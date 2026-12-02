/**
 * Cool Care — Central Business Configuration
 * ---------------------------------------------------------------------------
 * Update these values (or set matching NEXT_PUBLIC_* environment variables)
 * before publishing to production.
 */

export const BUSINESS_CONFIG = {
  brandName: "Cool Care",
  legalName: "Cool Care Service & Maintenance",
  tagline: "Service & Maintenance",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://coolcareacservice.com",

  // Cool Care verified phone & WhatsApp number
  phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY || "+91 99475 05260",
  phoneHref: process.env.NEXT_PUBLIC_BUSINESS_PHONE_HREF || "+919947505260",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919947505260",
  email:
    process.env.NEXT_PUBLIC_BUSINESS_EMAIL ||
    "coolcareacrepairingandservice@gmail.com",

  // Service-Area Business (SAB) details — no fake street address published
  clientsServed: "5,000+",
  city: "Thiruvananthapuram",
  alternateCityName: "Trivandrum",
  state: "Kerala",
  country: "IN",
  serviceAreaLabel: "All Thiruvananthapuram District (Trivandrum), Kerala",

  // 24/7 service availability (matches Cool Care 24-Hour Service coverage)
  operatingHoursLabel: "24/7 Available • Emergency & Doorstep AC Support",
  openingHoursSchema: [
    {
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],

  // Google Business Profile, Social & Analytics (add real links/IDs once active)
  googleBusinessProfileUrl:
    process.env.NEXT_PUBLIC_GBP_URL ||
    "https://www.google.com/maps/search/?api=1&query=Cool+Care+AC+Service+Thiruvananthapuram",
  googleReviewUrl:
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
    "https://www.google.com/maps/search/?api=1&query=Cool+Care+AC+Service+Thiruvananthapuram",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    "https://www.instagram.com/cool_care_tvm/",
  instagramHandle: "@cool_care_tvm",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",

  // Default pre-filled WhatsApp booking message
  defaultWhatsappMessage:
    "Hi Cool Care, I would like to book an AC service in Thiruvananthapuram district. Please share technician availability.",
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || BUSINESS_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCallUrl(): string {
  return `tel:${BUSINESS_CONFIG.phoneHref}`;
}
