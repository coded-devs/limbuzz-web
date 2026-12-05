# SYSTEM.md — Website engineering

## Scope and dependencies

This is the standalone `coded-devs/limbuzz-web` repository, nested inside a separate parent Git repository in the supplied workspace. Run all project commands inside `limbuzz-web`. At discovery on 2026-11-28, local `main` tracked cached `origin/main`; these were the only local/cached branch refs. Remote state and protection were not queried. Git authorization is owned by AGENTS.md.

Use the existing Next.js App Router, React, TypeScript, Tailwind CSS, Lucide and pnpm stack. Exact versions and commands live in package.json and pnpm-lock.yaml; Node 24 is required. Keep dependency changes intentional. Read installed Next.js guides before framework changes. Static sections are server components; the navigation and simulated SOS walkthrough are small client islands. There is no product backend/API, account system, database, server collection form or dashboard.

## Structure and ownership

- `src/app/`: thin route composition, metadata, root layout, global CSS imports, robots and sitemap. Preserve `/`, `/download`, `/privacy`, `/terms`, `/releases`, `/support` and not-found behavior.
- `src/components/layout/`: navigation, footer and document shell.
- `src/components/landing/`: cohesive independent story sections, custom connection graphic and simulated SOS walkthrough. Do not tie installation content to a landing-page aggregation file.
- `src/components/download/`: installation guide, public release presentation and development-only internal panel.
- `src/components/ui/`: controls actually shared across features; currently the icon helper. Avoid a generic design-system framework for this MVP.
- `src/content/`: FAQ copy, emergency-workflow copy and the owner-supplied film configuration. Product claims still follow PRODUCT.md.
- `src/config/`: site configuration and the two distinct APK gates.
- `src/styles/`: base tokens/controls, layout, landing and download CSS. `src/app/globals.css` is the single ordered import entry. Selectors are owned by these four files, with one ordered import entry. The redesign replaces the legacy selector sets rather than appending a second visual system. Keep future feature styling with its owner.
- `public/` and `references/`: media contract in ASSETS.md. Create no empty future-media folders.
- `tests/`: release and internal-distribution policies, prelaunch indexing/configuration, community states and simulated-hold timing/cancellation.

Preserve useful behavior and public URLs rather than historical file boundaries. Update imports, tests, docs and media consumers with every move. Delete unused code only after checking references; no parallel legacy implementations or speculative abstraction layers. The old recreated-image gallery was replaced by an explicitly simulated workflow and owner-supplied films. The old illustrations remain in references/legacy-visuals outside public assets.

## Simulated walkthrough and media

SOSWalkthrough is entirely browser-local. Its only effects are timer/progress and step changes; it has no fetch, tel/sms links, permissions, device actions or persistence. A completed three-second pointer/keyboard hold advances to an illustration of attempts; early release, pointer cancellation, focus/visibility loss and unmount cancel pending work. A non-hold alternative and direct step selectors are available. All screen sizes use three direct step selectors. The selected explanation, hold and sequence scenes appear inside a conceptual Android-style frame on larger screens; mobile removes the hardware surround and uses the available panel width. The disclosure distinguishes the concept from an actual app interface. During a hold, a segmented dial and countdown show elapsed input. Completing the hold moves focus to Next without scrolling. A noscript ordered guide preserves all three explanations without JavaScript. The timing tests execute the real component handlers with deterministic time; browser checks cover the actual controls.

Motion is limited to a finite connection-line entrance and brief user-triggered scene/sequence transitions. Reduced-motion CSS disables it and transitions, and meaningful hold progress does not hide content. The two owner-supplied films use native controls, playsInline, no autoplay, preload=none and genuine posters. Accessible alternatives and provenance are recorded in ASSETS.md. The factual section uses a text-led split layout with no placeholder; there is no unused future-media renderer or null media configuration.

## Frontend quality

Use consistent CSS variables, semantic HTML, clear focus, mobile layouts and stable media dimensions. Prefer native CSS for simple motion; add a library only when the chosen design materially benefits. Keep static content useful without animation and keep client bundles small. No analytics, tracking or data collection by default. Avoid costly autoplay. Target LCP <=2.5s, CLS <=0.1 and INP <=200ms; local checks do not establish field performance. DESIGN.md owns visual/accessibility expectations.

## Origin and hosting

No confirmed domain or deployment exists. Vercel is a possible future host, not an approved integration. `src/config/site.ts` validates optional HTTPS `SITE_URL` and `COMMUNITY_URL`; `.env.example` documents setup. With no site origin, omit canonicals and absolute social-image metadata, use noindex/nofollow, disallow crawling and return an empty sitemap. With an approved origin, emit canonical and sitemap URLs from that origin. Legal drafts remain noindex and excluded from the sitemap. The owner has requested a blank community URL for now. Without it, the community section renders a disabled join button with availability text. A verified URL activates that community destination. Separately, the owner-approved tester Google Form in src/content/testing.ts is linked from the hero, navigation and community chapter. It never enables APK access. Applications are handled externally, without an iframe or website submission endpoint.

The fonts are fetched at build/dev compilation by `next/font/google` and served locally to visitors. Preserve the headers in next.config.ts: nosniff, referrer policy, frame denial and disabled camera/microphone/geolocation. No new API routes, deployment, DNS, hosting or CI configuration is needed for the redesign.

## Public APK gate

`src/config/release.ts` remains the verified-public-release gate: verified false, signing unverified, and no public-release metadata configured. It explicitly rejects the known internal artifact hash even if someone mistakenly marks it as verified and release-signed. Preserve this regression test and all required metadata checks.

On 2026-12-05 the owner explicitly changed the requested distribution to an externally hosted MVP build for testers, with honest testing labels. src/config/mvp-build.ts owns its URL, observed metadata and owner-supplied 2026-12-04 availability date. The download page shows MvpBuildPanel while no verified public release exists. Its action says Download MVP test build, identifies the debug signing and limits use to controlled simulations with consenting contacts. This is an intentional owner-authorized test-distribution path, not a verified public release or an authenticated/private access system. The existing internal API route, localhost checks and production denial stay unchanged. No APK is copied or served by this website.

Read-only inspection of the hosted v1.0.1 APK found an Android Debug signing-block certificate (SHA-256 fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c) and the same file SHA-256 as internalApk.sha256. Certificate extraction is not complete cryptographic APK signature verification. That evidence governs the debug-signed label; do not portray this MVP as release-signed. A future verified public release still needs a suitable artifact and complete attested metadata.

The external APK is not a website asset. Do not search unrelated directories, copy it to public/, commit, upload, rebuild, re-sign or modify it. Enabling a release requires signature/hash/size/version/compatibility evidence, physical install and standalone launch without Metro, a real public URL and owner approval before enabling distribution. A signing-key change can affect existing installations; it belongs to the Android release task. Keep Android security checks enabled.

Unapproved or incomplete production releases remain unavailable. The current owner-approved testing path leads from Try the Android MVP to download details; tester programme registration is a separate action. A future verified public release restores the production Android action. Direct downloads, store links or QR codes require a real approved destination. Desktop/iOS visitors must understand Android availability. No public APK is required for the site to build.

## Internal development boundary

Retain `src/app/api/internal-build/route.ts`, `src/config/internal-apk.ts`, the internal panel and policy tests. This is existing development tooling, not a product backend. A future removal requires explicit scope agreement.

- Production and non-development modes deny serving before artifact access.
- Only the loopback development URL and localhost host header pass; cross-site requests are denied by the existing checks.
- The exact relative external artifact must be a regular file with the expected size and SHA-256. Missing/mismatched files return unavailable normally. Recorded metadata does not prove release readiness or signature validity.
- Downloads retain private/no-store, noindex/noarchive and nosniff headers; failures return 404/no-store.
- Keep the local panel and internal artifact separate from public release configuration. Do not broaden access or force static export while this Node route remains.

## Verification and handoff

Run `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`. A fresh checkout may need `pnpm exec next typegen` before the standalone typecheck because tsconfig includes generated route types. Run `pnpm dev` for development and `pnpm start` after build for production verification.

Inspect home and supporting pages at 360/390px mobile, ~768px tablet and 1440px desktop. Check navigation/anchors, keyboard/focus, reduced motion, FAQ, walkthrough hold/cancel, skip/next/replay, both community CTA states, overflow, missing media, unavailable release and production denial of the internal endpoint. Review console/network errors and performance when tooling permits. Do not trigger SMS, calls or Android builds. Report actual check results, browser evidence, structure/doc changes, remaining media and limits; distinguish observed results from unverified product claims.

Generated local review screenshots may be kept in ignored `artifacts/local-review/`, outside the public asset bundle and build output. They are review evidence, not product media or permanent context documents.
