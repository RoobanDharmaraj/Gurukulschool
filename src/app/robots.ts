import type { MetadataRoute } from "next";
import { school } from "@/config/school";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: school.isDemo ? undefined : "/",
      disallow: school.isDemo ? "/" : "/api/",
    },
    sitemap: `${school.siteUrl}/sitemap.xml`,
  };
}
