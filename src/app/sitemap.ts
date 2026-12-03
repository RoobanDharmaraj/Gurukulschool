import type { MetadataRoute } from "next";
import { school } from "@/config/school";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/academics",
    "/robotics-ai",
    "/campus",
    "/admissions",
    "/scholarship",
    "/careers",
    "/events",
    "/gallery",
    "/contact",
    "/privacy",
    "/designs/heritage",
    "/designs/horizon",
    "/designs/bloom",
    "/designs/grove",
  ].map((path) => ({
    url: `${school.siteUrl}${path}/`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
