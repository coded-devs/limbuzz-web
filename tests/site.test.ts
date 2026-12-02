import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

// Isolate module-level environment configuration for each launch scenario.
function inspect(site = "", community = "") {
  return spawnSync(
    process.execPath,
    [
      "--import",
      "tsx",
      "--input-type=commonjs",
      "--eval",
      `
        const { canonical, communityUrl } = require('./src/config/site.ts');
        const robots = require('./src/app/robots.ts').default;
        const sitemap = require('./src/app/sitemap.ts').default;
        console.log(JSON.stringify({
          canonical: canonical('/download') ?? null,
          community: communityUrl?.href ?? null,
          robots: robots(),
          sitemap: sitemap(),
        }));
      `,
    ],
    {
      encoding: "utf8",
      env: { ...process.env, SITE_URL: site, COMMUNITY_URL: community },
    },
  );
}

test("unconfigured previews have no canonical origin and remain unindexed", () => {
  const result = inspect();
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), {
    canonical: null,
    community: null,
    robots: { rules: { userAgent: "*", disallow: "/" } },
    sitemap: [],
  });
});

test("an approved origin supplies canonical and sitemap URLs", () => {
  const result = inspect(
    "https://site.limbuzz.test",
    "https://community.limbuzz.test/join",
  );
  assert.equal(result.status, 0, result.stderr);
  const actual = JSON.parse(result.stdout);
  assert.deepEqual(actual.canonical, {
    canonical: "https://site.limbuzz.test/download",
  });
  assert.equal(actual.community, "https://community.limbuzz.test/join");
  assert.deepEqual(
    actual.sitemap,
    ["/", "/download", "/releases", "/support"].map((path) => ({
      url: new URL(path, "https://site.limbuzz.test").href,
    })),
  );
  assert.deepEqual(actual.robots, {
    rules: { userAgent: "*", allow: "/", disallow: ["/privacy", "/terms"] },
    sitemap: "https://site.limbuzz.test/sitemap.xml",
  });
});

test("malformed, insecure and credentialed configuration is rejected", () => {
  for (const site of [
    "invalid",
    "http://site.limbuzz.test",
    "https://user:secret@site.limbuzz.test",
    "https://site.limbuzz.test/path",
    "https://site.limbuzz.test/?q=1",
    "https://site.limbuzz.test/#fragment",
  ]) {
    const result = inspect(site);
    assert.notEqual(result.status, 0, site);
    assert.match(result.stderr, /Invalid URL|SITE_URL must be/);
  }
  for (const community of [
    "invalid",
    "http://community.limbuzz.test",
    "https://user:secret@community.limbuzz.test",
  ]) {
    const result = inspect("", community);
    assert.notEqual(result.status, 0, community);
    assert.match(result.stderr, /Invalid URL|COMMUNITY_URL must be/);
  }
});
