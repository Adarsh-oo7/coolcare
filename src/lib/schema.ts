import { BUSINESS_CONFIG } from "@/config/business";
import {
  AC_BRANDS_SUPPORTED,
  CONFIRMED_MAIN_AREAS,
  FaqItem,
  LOCALITY_CLUSTERS,
  SERVICE_PROCESS_STEPS,
  SERVICES,
  VIDEO_TRANSCRIPT,
} from "@/data/seo-data";

export function buildHvacBusinessSchema() {
  const hasVerifiedGbpUrl =
    Boolean(BUSINESS_CONFIG.googleBusinessProfileUrl) &&
    !BUSINESS_CONFIG.googleBusinessProfileUrl.includes("/maps/search/");

  const clusterPrimaryAreas = LOCALITY_CLUSTERS.flatMap(
    (cluster) => cluster.primaryLocations
  );

  const areaNames = Array.from(
    new Set([
      "Thiruvananthapuram District",
      ...CONFIRMED_MAIN_AREAS,
      ...clusterPrimaryAreas,
      "Trivandrum",
    ])
  );

  const sameAsLinks = [
    BUSINESS_CONFIG.instagramUrl,
    ...(hasVerifiedGbpUrl ? [BUSINESS_CONFIG.googleBusinessProfileUrl] : []),
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${BUSINESS_CONFIG.siteUrl}/#hvac-business`,
    name: BUSINESS_CONFIG.brandName,
    alternateName: BUSINESS_CONFIG.legalName,
    url: `${BUSINESS_CONFIG.siteUrl}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${BUSINESS_CONFIG.siteUrl}/#logo`,
      url: `${BUSINESS_CONFIG.siteUrl}/favicon-576x576.png`,
      contentUrl: `${BUSINESS_CONFIG.siteUrl}/favicon-576x576.png`,
      width: 576,
      height: 576,
      caption: BUSINESS_CONFIG.legalName,
    },
    image: [
      `${BUSINESS_CONFIG.siteUrl}/images/cool-care-og-banner.jpg`,
      `${BUSINESS_CONFIG.siteUrl}/images/ac-service-trivandrum-hero.jpg`,
      `${BUSINESS_CONFIG.siteUrl}/images/ac-deep-cleaning-service.jpg`,
    ],
    description:
      "Trusted by 5,000+ clients across all locations in Thiruvananthapuram (Trivandrum) district. Cool Care provides 24/7 doorstep AC repair, installation, uninstallation, AC copper piping, leak-checked R32/R410A/R22 gas filling, and AC AMC for Split, Window, Inverter, Cassette, Ductable, Centralised, and Tower ACs across all companies.",
    slogan: "5,000+ Clients Served • AC Service & Maintenance for All Companies",
    telephone: BUSINESS_CONFIG.phoneHref,
    email: BUSINESS_CONFIG.email,
    priceRange: "$$",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Bank Transfer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sreekariyam, Thiruvananthapuram",
      addressRegion: "KL",
      postalCode: "695017",
      addressCountry: BUSINESS_CONFIG.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 8.5476,
      longitude: 76.9158,
    },
    ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
    knowsAbout: [
      "AC service near me",
      "AC repair near me",
      "AC technician near me",
      "AC gas refill near me",
      "Best AC service centre near me",
      "AC repair in Trivandrum",
      "AC service in Thiruvananthapuram district",
      "Inverter AC repair and PCB troubleshooting",
      "Split AC service and deep cleaning",
      "Window AC repair and servicing",
      "Cassette AC service and maintenance",
      "Ductable AC repair and maintenance",
      "Centralised AC service and maintenance",
      "Tower AC service and repair",
      "AC piping services and concealed copper piping",
      "AC AMC annual maintenance contracts",
      "AC gas filling and R32 R410A R22 leak checking",
      "AC installation, uninstallation and shifting",
      "All brand AC service and maintenance",
      ...AC_BRANDS_SUPPORTED.map(
        (brand) => `${brand} AC service and repair in Trivandrum`
      ),
      "AC water leakage and not cooling repair",
    ],
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: 8.5476,
          longitude: 76.9158,
        },
        geoRadius: "45000",
      },
      ...areaNames.map((area) => ({
        "@type": "AdministrativeArea",
        name: `${area}, Kerala, India`,
      })),
    ],
    openingHoursSpecification: BUSINESS_CONFIG.openingHoursSchema.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: item.dayOfWeek,
      opens: item.opens,
      closes: item.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AC Repair & Maintenance Services in Thiruvananthapuram District",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${BUSINESS_CONFIG.siteUrl}/ac-services-trivandrum/#${service.id}`,
          name: service.title,
          serviceType: service.shortTitle,
          description: service.summary,
          url: `${BUSINESS_CONFIG.siteUrl}/ac-services-trivandrum/#${service.id}`,
          provider: {
            "@id": `${BUSINESS_CONFIG.siteUrl}/#hvac-business`,
          },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Thiruvananthapuram District, Kerala, India",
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
    url: `${BUSINESS_CONFIG.siteUrl}/`,
    name: BUSINESS_CONFIG.brandName,
    alternateName: [
      "Cool Care AC Service",
      BUSINESS_CONFIG.legalName,
      "coolcareacservice.com",
    ],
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

export function buildServicesItemListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Cool Care AC Repair, Cleaning, Piping, Gas Filling & AMC Services in Thiruvananthapuram",
    numberOfItems: SERVICES.length,
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${BUSINESS_CONFIG.siteUrl}/ac-services-trivandrum/#${service.id}`,
    })),
  };
}

export function buildServiceHowToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Book Doorstep AC Service in Thiruvananthapuram with Cool Care",
    description:
      "Simple 3-step process for doorstep AC repair, deep cleaning, gas filling, copper piping, installation, or AMC anywhere in Thiruvananthapuram district.",
    step: SERVICE_PROCESS_STEPS.map((item, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: item.title,
      text: item.description,
    })),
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
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2"],
    },
  };
}

export function buildVideoSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Cool Care Service & Maintenance – AC Repair & Service in Thiruvananthapuram",
    description:
      "Watch Cool Care explain why periodic AC servicing prevents dust & allergy triggers, covering all AC brands in Thiruvananthapuram (Sreekariyam & across all locations in Thiruvananthapuram district) with warranty-backed doorstep service.",
    thumbnailUrl: [
      `${BUSINESS_CONFIG.siteUrl}/images/cool-care-work-video-poster.jpg`,
    ],
    contentUrl: `${BUSINESS_CONFIG.siteUrl}/videos/cool-care-ac-service-trivandrum.mp4`,
    uploadDate: "2026-11-30T14:25:30+05:30",
    duration: "PT47S",
    inLanguage: "ml-IN",
    transcript: `${VIDEO_TRANSCRIPT.malayalam} ${VIDEO_TRANSCRIPT.english}`,
    publisher: {
      "@id": `${BUSINESS_CONFIG.siteUrl}/#hvac-business`,
    },
  };
}
