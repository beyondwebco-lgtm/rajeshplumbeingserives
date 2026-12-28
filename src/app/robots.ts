import type { MetadataRoute } from "next";
import { hasValidSiteUrl, siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = hasValidSiteUrl()
    ? siteConfig.siteUrl.replace(/\/$/, "")
    : undefined;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(base ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}
