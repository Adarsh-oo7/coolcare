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
  serviceAreaLabel: "Thiruvananthapuram (Trivandrum) & Nearby Towns",

  // Update with confirmed operating hours before publishing
  operatingHoursLabel: "Monday – Saturday: 8:30 AM – 7:30 PM | Sunday: By Appointment",
  openingHoursSchema: [
    {
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:30",
      closes: "19:30",
    },
  ],

  // Google Business Profile & Analytics (add real links/IDs once active)
  googleBusinessProfileUrl:
    process.env.NEXT_PUBLIC_GBP_URL ||
    "https://www.google.com/maps/search/?api=1&query=Cool+Care+AC+Service+Thiruvananthapuram",
  googleReviewUrl:
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
    "https://www.google.com/maps/search/?api=1&query=Cool+Care+AC+Service+Thiruvananthapuram",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",

  // Default pre-filled WhatsApp booking message
  defaultWhatsappMessage:
    "Hi Cool Care, I would like to book an AC service in Thiruvananthapuram. Please share technician availability.",
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || BUSINESS_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCallUrl(): string {
  return `tel:${BUSINESS_CONFIG.phoneHref}`;
}
