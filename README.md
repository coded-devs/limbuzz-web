# LIMBUZZ Web

The single-page website for LIMBUZZ, an Android personal-safety app. Product behavior and public claims are documented in [PRODUCT.md](PRODUCT.md).

## Local setup

Use Node.js 24 and pnpm 11.18.0. From this directory:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables or APK file are needed for local development. Inter and Space Grotesk are fetched at build time by `next/font/google`, then served by the site.

To preview a production build locally:

```sh
pnpm build
pnpm start
```

Both commands bind to `localhost`.

## Configuration

Copy `.env.example` to the ignored `.env.local` file when you need to configure either value:

| Variable        | Purpose                                                                            |
| --------------- | ---------------------------------------------------------------------------------- |
| `SITE_URL`      | Optional approved HTTPS site origin for canonical and sitemap URLs.                |
| `COMMUNITY_URL` | Optional HTTPS community invitation. If unset, the join control stays unavailable. |

## Project map

```text
src/
  app/                 landing page, metadata, redirects, robots, sitemap and protected API route
  components/
    layout/            site navigation and footer
    landing/           story sections, two videos and interactive SOS demonstration
  config/              site, community and Android download configuration
  content/             concise FAQ and SOS workflow copy
  styles/              base tokens, layout and landing page styles
public/                official brand files and product videos
references/            brand guide and archived artwork
tests/                 configuration, Android distribution safeguards and interactions
```

The public experience lives at `/`. Legacy content URLs redirect to matching sections. The interactive SOS preview runs in the browser only; it does not send messages, place calls, record audio or request permissions. Community invitations are configured separately from Android downloads.

## Quality checks

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

For repository ownership and the complete validation checklist, see [AGENTS.md](AGENTS.md), [DESIGN.md](DESIGN.md), [SYSTEM.md](SYSTEM.md) and [ASSETS.md](ASSETS.md).
