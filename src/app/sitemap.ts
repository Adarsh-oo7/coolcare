import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG } from "@/config/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS_CONFIG.siteUrl.replace(/\/$/, "");
  const lastModified = new Date("2026-12-05T00:00:00+05:30");

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${baseUrl}/images/cool-care-og-banner.jpg`,
        `${baseUrl}/images/ac-service-trivandrum-hero.jpg`,
        `${baseUrl}/images/ac-repair-trivandrum.jpg`,
        `${baseUrl}/images/ac-jet-wash-cleaning-trivandrum.webp`,
        `${baseUrl}/images/ac-gas-filling-check.jpg`,
        `${baseUrl}/images/ac-installation-trivandrum.jpg`,
      ],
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
      priority: 0.9,
      images: [
        `${baseUrl}/images/ac-deep-cleaning-service.jpg`,
        `${baseUrl}/images/ac-repair-trivandrum.jpg`,
        `${baseUrl}/images/ac-jet-wash-cleaning-trivandrum.webp`,
        `${baseUrl}/images/ac-gas-filling-check.jpg`,
        `${baseUrl}/images/ac-installation-trivandrum.jpg`,
        `${baseUrl}/images/ac-uninstallation-shifting-trivandrum.jpg`,
        `${baseUrl}/images/ac-copper-piping-pressure-check-trivandrum.jpg`,
        `${baseUrl}/images/ac-amc-maintenance-trivandrum.jpg`,
        `${baseUrl}/images/ac-installation-commercial.jpg`,
      ],
    },
  ];
}
