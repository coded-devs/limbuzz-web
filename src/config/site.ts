import type { Metadata } from "next";

const origin = process.env.SITE_URL;
export const siteUrl = origin ? new URL(origin) : null;
if (
  siteUrl &&
  (siteUrl.protocol !== "https:" ||
    siteUrl.username ||
    siteUrl.password ||
    siteUrl.pathname !== "/" ||
    siteUrl.search ||
    siteUrl.hash)
)
  throw new Error("SITE_URL must be an approved HTTPS origin");
export const description =
  "LIMBUZZ is a personal safety app that helps you alert the people you trust when you need help.";

// Local and preview builds omit a canonical origin until the site URL is configured.
export function canonical(path: string): Metadata["alternates"] {
  return siteUrl ? { canonical: new URL(path, siteUrl).href } : undefined;
}

const invitation = process.env.COMMUNITY_URL?.trim();
export const communityUrl = invitation ? new URL(invitation) : null;
if (
  communityUrl &&
  (communityUrl.protocol !== "https:" ||
    communityUrl.username ||
    communityUrl.password)
) {
  throw new Error("COMMUNITY_URL must be an HTTPS invitation URL");
}
