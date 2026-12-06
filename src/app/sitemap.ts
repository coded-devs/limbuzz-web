import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl;
  return origin ? [{ url: new URL("/", origin).href }] : [];
}
