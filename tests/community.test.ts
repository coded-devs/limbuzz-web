import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

function renderCommunity(url: string) {
  const result = spawnSync(
    process.execPath,
    [
      "--import",
      "tsx",
      "--input-type=commonjs",
      "--eval",
      `
    const { createElement } = require('react');
    const { renderToStaticMarkup } = require('react-dom/server');
    const { CommunityAction } = require('./src/components/landing/community.tsx');
    console.log(renderToStaticMarkup(createElement(CommunityAction)));
  `,
    ],
    {
      encoding: "utf8",
      env: { ...process.env, COMMUNITY_URL: url, SITE_URL: "" },
    },
  );
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

test("an unconfigured community keeps an honest, non-interactive invitation", () => {
  const html = renderCommunity("");
  assert.match(
    html,
    /<button[^>]*disabled=""[^>]*aria-describedby="community-availability"/,
  );
  assert.match(html, /Invitation coming soon/);
  assert.doesNotMatch(html, /href=/);
});

test("a configured community renders the verified invitation destination", () => {
  const html = renderCommunity("https://community.limbuzz.test/join");
  assert.match(html, /href="https:\/\/community\.limbuzz\.test\/join"/);
  assert.match(html, /Join the community/);
  assert.doesNotMatch(html, /disabled=|Invitation coming soon/);
});
