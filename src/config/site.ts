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
  "An Android personal-safety app that helps you alert trusted contacts with SMS, a call and location when available. Cellular service is required.";

// Prelaunch previews have no canonical production identity until an origin is approved.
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
