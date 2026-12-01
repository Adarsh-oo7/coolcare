import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG } from "@/config/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS_CONFIG.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/ac-services-trivandrum/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
