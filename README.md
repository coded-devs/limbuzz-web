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
| `COMMUNITY_URL` | Confirmed HTTPS community invitation. Unset: the hero leads to the community section, which explains the pending invitation beside a disabled join control.                    |

No domain is confirmed. Changing configuration does not authorize deployment. Public release configuration remains disabled; see SYSTEM.md before any distribution work.

## Source map

```text
src/
  app/                 routes, root layout, metadata and CSS entry point
  components/
    layout/            header, footer and supporting-page shell
    landing/           story sections, signal graphic, simulated SOS and one genuine-media slot
    download/          installation, public release and local test-build panels
    ui/                shared icon control
  config/              site origin, public release gate, internal APK boundary
  content/             FAQs, emergency sequence and genuine-media replacement configuration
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

`pnpm format` formats project sources and documentation. Type checking includes Next.js generated route types; after a clean install, run `pnpm exec next typegen` first if they have not been generated. The homepage includes an explicitly simulated three-second hold; it never sends messages, calls, records or requests permissions. COMMUNITY_URL remains blank at the owner’s request. ASSETS.md documents the single missing genuine walkthrough bundle. SYSTEM.md describes browser checks and release protections. Keep changes local; Git/publication rules are in AGENTS.md.
