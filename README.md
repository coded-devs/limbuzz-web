# Limbuzz Website

The single-page website for the Limbuzz personal-safety app.

## Stack

Next.js, React, TypeScript, Motion, and Lucide.

## Requirements and local setup

Use Node.js 24 and pnpm 11.18.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Set `SITE_URL` to the canonical HTTPS origin and `COMMUNITY_URL` to the community invitation URL for deployment. The community URL defaults to the Limbuzz invitation.

## Production

```sh

pnpm build
pnpm start
```

<p align="left"><strong>Built and maintained by : <img src="public/by/codeddevs-icon-512.png" alt="CodedDevs logo" width="18" height="18" style="vertical-align: middle; transform: translateY(-1px);" /> <a href="https://codeddevs.org">CodedDevs Technology LTD</a></strong></p>
