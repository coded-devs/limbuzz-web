import { test } from "node:test";
import assert from "node:assert/strict";
import { isPublicRelease, release, type Release } from "../src/config/release";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { internalApk } from "../src/config/internal-apk";
import { mvpBuild } from "../src/config/mvp-build";
import { Hero } from "../src/components/landing/hero";
import { faqs } from "../src/content/faqs";
const verified: Release = {
  verified: true,
  signing: "release",
  publicUrl: "https://downloads.limbuzz.test/limbuzz.apk",
  version: "2.0.0",
  versionCode: 2,
  android: "Android 10+",
  abis: ["arm64-v8a"],
  bytes: 12000000,
  sha256: "a".repeat(64),
  publishedAt: "2026-11-22",
  notes: ["Owner-verified release"],
};
test("the hosted debug artifact fails the verified-release gate", () => {
  assert.equal(isPublicRelease(release), false);
});

test("the landing page links directly to the configured Android download", () => {
  const html = renderToStaticMarkup(createElement(Hero));
  assert.ok(html.includes(`href="${mvpBuild.url}"`));
  assert.match(html, /Download App/);
  assert.match(html, /A faster way to reach out for <span[^>]*>help\.<\/span>/);
  assert.match(
    html,
    /Limbuzz helps you reach the people you trust when you need help\. Alert your emergency contacts, share your location and make emergency calls, even without mobile data\./,
  );
  assert.match(html, /Join Community/);
  assert.doesNotMatch(
    html,
    /Personal safety for Android|Early Android build|See how it works|Cellular service is required|download-disclosure/,
  );
  assert.ok(
    faqs.some(([, answer]) =>
      answer.includes(
        "This is an early Android build; don’t rely on it in an emergency.",
      ),
    ),
  );
  assert.doesNotMatch(
    html,
    /href="\/download"|MVP|Become a tester|Founding Members/,
  );
  assert.equal(new URL(mvpBuild.url).protocol, "https:");
});

test("the known internal artifact cannot pass with mistaken release attestations", () => {
  assert.equal(
    isPublicRelease({ ...verified, sha256: internalApk.sha256 }),
    false,
  );
});
test("complete owner-verified release enables download", () => {
  assert.equal(isPublicRelease(verified), true);
});
test("debug signing and incomplete attestations fail closed", () => {
  for (const value of [
    { signing: "debug" },
    { signing: "unverified" },
    { verified: false },
    { sha256: null },
    { bytes: 0 },
    { bytes: 1.5 },
    { version: null },
    { versionCode: 0 },
    { android: null },
    { abis: [] },
    { publishedAt: "unknown" },
    { notes: [] },
  ])
    assert.equal(
      isPublicRelease({ ...verified, ...value } as Release),
      false,
      JSON.stringify(value),
    );
});
test("private, credentialed, temporary and insecure URLs fail closed", () => {
  for (const publicUrl of [
    "bad",
    "http://host.test/a.apk",
    "https://github.com/o/r/releases/download/v1/a.apk",
    "https://api.github.com/repos/o/r/releases/assets/1",
    "https://user:password@host.test/a.apk",
    "https://host.test/a.apk?token=secret",
    "https://localhost/a.apk",
    "https://192.168.0.1/a.apk",
    "https://example.com/a.apk",
    "https://host.test/a.zip",
    "https://host.test/a.apk#fragment",
  ])
    assert.equal(isPublicRelease({ ...verified, publicUrl }), false, publicUrl);
});
