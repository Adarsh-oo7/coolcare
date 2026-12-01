import { BUSINESS_CONFIG } from "@/config/business";
import { CONFIRMED_MAIN_AREAS, FaqItem, SERVICES } from "@/data/seo-data";

export function buildHvacBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${BUSINESS_CONFIG.siteUrl}/#hvac-business`,
    name: BUSINESS_CONFIG.brandName,
    alternateName: BUSINESS_CONFIG.legalName,
    url: BUSINESS_CONFIG.siteUrl,
    logo: `${BUSINESS_CONFIG.siteUrl}/images/cool-care-logo.png`,
    image: `${BUSINESS_CONFIG.siteUrl}/images/cool-care-og-banner.jpg`,
    description:
      "Trusted by 5,000+ clients across Thiruvananthapuram (Trivandrum). Cool Care provides AC repair, installation, uninstallation, AC piping services, AC gas filling, AC AMC services, and service & maintenance for Split, Window, Cassette, Ductable, Centralised, and Tower AC systems across all companies.",
    slogan: "5,000+ Clients Served • AC Service & Maintenance for All Companies",
    telephone: BUSINESS_CONFIG.phoneHref,
    email: BUSINESS_CONFIG.email,
    priceRange: "$$",
    sameAs: [BUSINESS_CONFIG.googleBusinessProfileUrl],
    knowsAbout: [
      "AC repair in Trivandrum",
      "AC service in Thiruvananthapuram",
      "Split AC service and deep cleaning",
      "Window AC repair and servicing",
      "Cassette AC service and maintenance",
      "Ductable AC repair and maintenance",
      "Centralised AC service and maintenance",
      "Tower AC service and repair",
      "AC piping services and copper piping",
      "AC AMC annual maintenance contracts",
      "AC gas filling and refrigerant leak checking",
      "AC installation, uninstallation and shifting",
      "All brand AC service and maintenance",
      "AC water leakage and not cooling repair",
    ],
    areaServed: CONFIRMED_MAIN_AREAS.map((area) => ({
      "@type": "AdministrativeArea",
      name: `${area}, Kerala, India`,
    })),
    openingHoursSpecification: BUSINESS_CONFIG.openingHoursSchema.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: item.dayOfWeek,
      opens: item.opens,
      closes: item.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AC Repair & Maintenance Services in Thiruvananthapuram",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: `${BUSINESS_CONFIG.siteUrl}/ac-services-trivandrum/#${service.id}`,
          areaServed: {
            "@type": "City",
            name: "Thiruvananthapuram",
          },
        },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS_CONFIG.phoneHref,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Malayalam"],
    },
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BUSINESS_CONFIG.siteUrl}/#website`,
    url: BUSINESS_CONFIG.siteUrl,
    name: `${BUSINESS_CONFIG.brandName} – AC Service & Repair in Thiruvananthapuram`,
    inLanguage: ["en-IN", "ml-IN"],
    publisher: {
      "@id": `${BUSINESS_CONFIG.siteUrl}/#hvac-business`,
    },
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServicesBreadcrumbSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home – AC Service Trivandrum",
        item: `${BUSINESS_CONFIG.siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "AC Services & Areas in Trivandrum",
        item: `${BUSINESS_CONFIG.siteUrl}/ac-services-trivandrum/`,
      },
    ],
  };
}

export function buildWebPageSchema(params: {
  url: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${params.url}#webpage`,
    url: params.url,
    name: params.name,
    description: params.description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${BUSINESS_CONFIG.siteUrl}/#website`,
    },
    about: {
      "@id": `${BUSINESS_CONFIG.siteUrl}/#hvac-business`,
    },
  };
}

export function buildVideoSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Cool Care Service & Maintenance – AC Repair & Service in Thiruvananthapuram",
    description:
      "Watch Cool Care explain proper AC care, repair, deep cleaning, AC piping, gas filling, and AMC maintenance for Split, Window, Cassette, Ductable, Centralised, and Tower ACs across Thiruvananthapuram (Trivandrum).",
    thumbnailUrl: [
      `${BUSINESS_CONFIG.siteUrl}/images/cool-care-work-video-poster.jpg`,
    ],
    contentUrl: `${BUSINESS_CONFIG.siteUrl}/videos/cool-care-ac-service-trivandrum.mp4`,
    uploadDate: "2026-11-30T14:25:30+05:30",
    duration: "PT47S",
    inLanguage: "ml-IN",
    publisher: {
      "@id": `${BUSINESS_CONFIG.siteUrl}/#hvac-business`,
    },
  };
}
