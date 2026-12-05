# LIMBUZZ Web

The website for LIMBUZZ, an Android personal-safety app that helps people attempt to alert trusted contacts. This repository explains the product and its Android release status. Product behavior and website constraints live in [PRODUCT.md](PRODUCT.md).

## Project context

Start with [AGENTS.md](AGENTS.md). [DESIGN.md](DESIGN.md) owns the web experience and brand direction; [SYSTEM.md](SYSTEM.md) owns engineering and distribution; [ASSETS.md](ASSETS.md) owns media provenance and missing assets. The original [brand guide](references/LIMBUZZ_Brand_Guide.pdf) remains authoritative for identity.

## Run locally

Use Node.js 24 and pnpm 11.18.0. Run commands from this directory (`limbuzz-web`), not the parent `limbuzz-lp` repository.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local site](http://localhost:3000). No environment variables or APK are required. `next/font/google` fetches Inter and Space Grotesk during compilation; internet access is needed when fonts are not cached. Fonts are then served by the website, without browser requests to Google Fonts.

For a local production preview:

```sh
pnpm build
pnpm start
```

Both servers bind to `localhost`. The internal APK endpoint always returns 404 in production.

## Configuration

Leave `.env.example` unchanged and optionally copy it to ignored `.env.local`. Both settings are optional:

| Variable        | Behavior                                                                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `SITE_URL`      | Owner-approved HTTPS origin, with no path, credentials, query or fragment. Unset: no canonical/social-image origin, robots disallow crawling, empty sitemap, noindex metadata. |
| `COMMUNITY_URL` | Confirmed HTTPS community invitation. Unset: the community section keeps its join control disabled.                                                                            |

The owner-approved tester Google Form lives in src/content/testing.ts, separate from the community invitation and APK distribution. The portrait invitation uses public/videos/ and src/content/media.ts. ASSETS.md records provenance and the landscape film’s redactions and demonstration qualifications.

No domain is confirmed. Changing configuration does not authorize deployment. The owner-approved v1.0.1 testing download is configured in src/config/mvp-build.ts and clearly labeled a debug-signed Android MVP for controlled tests. The separate verified-public-release gate remains disabled and still rejects the known internal artifact. The external APK is not committed or served here; the internal local route remains restricted. See SYSTEM.md before changing distribution.

## Source map

```text
src/
  app/                 routes, root layout, metadata and CSS entry point
  components/
    layout/            header, footer and supporting-page shell
    landing/           story sections, signal graphic, simulated SOS and two supplied films
    download/          installation, public release and local test-build panels
    ui/                shared icon control
  config/              site origin, public release gate, internal APK boundary
  content/             FAQs, emergency sequence and film configuration and tester registration
  styles/              base tokens, layout, landing and download styles
public/                official brand identity and existing social image
references/            original brand PDF and archived concept artwork
tests/                release, internal APK, prelaunch configuration, community and demo tests
```

The public routes are `/`, `/download`, `/privacy`, `/terms`, `/releases` and `/support`, plus not-found, `robots.txt` and `sitemap.xml`. Privacy and terms remain drafts. The only API route is the existing development-only `/api/internal-build`; there is no product API.

## Quality checks

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

`pnpm format` formats project sources and documentation. Type checking includes Next.js generated route types; after a clean install, run `pnpm exec next typegen` first if they have not been generated. The homepage includes an explicitly simulated three-second hold; it never sends messages, calls, records or requests permissions. COMMUNITY_URL remains blank at the owner’s request. ASSETS.md records the supplied films and requirements for any future app captures. SYSTEM.md describes browser checks and release protections. Keep changes local; Git/publication rules are in AGENTS.md.
