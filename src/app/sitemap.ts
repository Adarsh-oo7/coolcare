import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG } from "@/config/business";
import { LOCATION_HUBS } from "@/data/locations-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS_CONFIG.siteUrl.replace(/\/$/, "");
  const lastModified = new Date("2026-12-04T00:00:00+05:30");

  const locationEntries: MetadataRoute.Sitemap = LOCATION_HUBS.map((hub) => ({
    url: `${baseUrl}/${hub.slug}/`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      videos: [
        {
          title:
            "Cool Care Service and Maintenance – AC Repair and Service in Thiruvananthapuram",
          thumbnail_loc: `${baseUrl}/images/cool-care-work-video-poster.jpg`,
          description:
            "Watch Cool Care explain why periodic AC servicing prevents dust and allergy triggers, covering all AC brands across all locations in Thiruvananthapuram district with warranty-backed doorstep service.",
          content_loc: `${baseUrl}/videos/cool-care-ac-service-trivandrum.mp4`,
          duration: 47,
          publication_date: "2026-11-30T14:25:30+05:30",
        },
      ],
    },
    {
      url: `${baseUrl}/ac-services-trivandrum/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...locationEntries,
  ];
}
