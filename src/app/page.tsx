import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ExternalLink,
  Clock,
  Phone,
  Mail,
  Instagram,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  CONFIRMED_MAIN_AREAS,
  COVERAGE_TABLE_ROWS,
  HOME_FAQS,
  SERVICES,
  TRUST_STATS,
  WHY_CHOOSE_POINTS,
} from "@/data/seo-data";
import { buildFaqSchema, buildVideoSchema, buildWebPageSchema } from "@/lib/schema";
import { CallButton, WhatsAppButton } from "@/components/ActionButtons";
import { BookingForm } from "@/components/BookingForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServiceIcon } from "@/components/ServiceIcon";
import { VideoShowcase } from "@/components/VideoShowcase";
import { QuickRepairChecklist } from "@/components/QuickRepairChecklist";

const HOME_TITLE = "AC Service & Repair Trivandrum | 5,000+ Clients | Cool Care";
const HOME_DESCRIPTION = `5,000+ clients in Thiruvananthapuram. Warranty-backed AC repair, cleaning, gas filling, piping, installation & AMC. Call ${BUSINESS_CONFIG.phoneDisplay}.`;

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  keywords: [
    "AC service near me",
    "AC repair near me",
    "AC technician near me",
    "AC gas refill near me",
    "best AC service centre near me",
    "AC service in Trivandrum",
    "AC repair in Trivandrum",
    "AC service centre Thiruvananthapuram",
    "AC home service Trivandrum",
    "Inverter AC repair Trivandrum",
    "AC piping services Trivandrum",
    "AC AMC services Trivandrum",
    "AC gas filling Trivandrum",
    "AC installation and uninstallation Trivandrum",
    "Split AC and Window AC service Trivandrum",
    "Cassette AC service Thiruvananthapuram",
    "Ductable AC repair Trivandrum",
    "Centralised AC maintenance Trivandrum",
    "Tower AC service Trivandrum",
    "AC service for all companies Trivandrum",
    "AC repair Attingal",
    "AC service Kazhakkoottam",
    "AC repair Pattom",
    "AC service Varkala",
    "AC repair Neyyattinkara",
    "AC service Nedumangad",
    "AC repair Kattakada",
    "AC service Balaramapuram",
    "AC repair Kovalam",
    "AC service Parassala",
    "AC service Thiruvananthapuram district",
    "വീട്ടിൽ AC സർവീസ്",
    "എസി റിപ്പയർ തിരുവനന്തപുരം",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_CONFIG.brandName,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: `${BUSINESS_CONFIG.siteUrl}/`,
    images: [
      {
        url: "/images/cool-care-og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Cool Care Service & Maintenance – 24/7 AC Repair & Service in Thiruvananthapuram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/images/cool-care-og-banner.jpg"],
  },
};

export default function HomePage() {
  const faqSchema = buildFaqSchema(HOME_FAQS);
  const videoSchema = buildVideoSchema();
  const webPageSchema = buildWebPageSchema({
    url: `${BUSINESS_CONFIG.siteUrl}/`,
    name: HOME_TITLE,
    description: HOME_DESCRIPTION,
  });

  const featuredServices = SERVICES.slice(0, 4);
  const specializedServices = SERVICES.slice(4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />

      {/* 1. ART-DIRECTED EDITORIAL HERO */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#F4F8FC]">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/ac-service-trivandrum-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center lg:object-[70%_30%] opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/82 via-white/68 to-white/75 lg:bg-gradient-to-r lg:from-white/88 lg:via-white/62 lg:to-white/25" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Hero Left: Editorial Message & CTAs */}
            <div className="min-w-0 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#0A274D] sm:text-sm">
                <span className="inline-flex items-center gap-1.5 text-[#15803D]">
                  <Clock className="h-4 w-4 shrink-0 text-[#1FA855]" aria-hidden="true" />
                  <span>24/7 Available</span>
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  |
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#0A4DA3]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>All Locations in Thiruvananthapuram District</span>
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A274D] sm:text-4xl lg:text-[2.75rem]">
                <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#00449E] sm:text-sm">
                  <Image
                    src="/images/coolcare-emblem.png"
                    alt=""
                    width={24}
                    height={24}
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0"
                  />
                  <span>AC Service &amp; Repair in Thiruvananthapuram</span>
                </span>
                <span className="sr-only"> — </span>
                <span className="block">
                  Stay Cool. We&apos;ve Got Your{" "}
                  <span className="text-[#0A4DA3]">Comfort Covered.</span>
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base lg:text-[17px]">
                Looking for reliable 24/7{" "}
                <strong className="font-semibold text-[#0A274D]">
                  AC service &amp; repair near you
                </strong>
                ? Cool Care provides doorstep deep cleaning, gas filling, copper piping,
                installation &amp; AMC across all locations in Thiruvananthapuram
                (Trivandrum) district — trusted by {BUSINESS_CONFIG.clientsServed} homes
                and businesses for all AC brands.
              </p>

              {/* Prominent Primary Actions */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:max-w-[540px] sm:grid-cols-2">
                <WhatsAppButton
                  label="Book AC Service on WhatsApp"
                  trackingLabel="hero_whatsapp"
                  size="lg"
                  className="w-full"
                />
                <CallButton
                  label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
                  trackingLabel="hero_call"
                  variant="primary"
                  size="lg"
                  className="w-full"
                />
              </div>

              {/* Clean Inline Trust Guarantees (No Card Clutter) */}
              <ul className="mt-7 grid grid-cols-1 gap-2.5 border-t border-slate-200/80 pt-5 text-xs font-medium text-[#0A274D] sm:grid-cols-2 sm:text-sm">
                {[
                  "24/7 emergency & doorstep AC support",
                  "Warranty-backed service for all brands",
                  "Split, Window, Cassette, Ductable & Tower",
                  "Leak-first R32, R410A & R22 gas filling",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#1FA855]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hero Right: Clean Booking Card */}
            <div id="book-service" className="min-w-0 lg:col-span-5">
              <BookingForm compact />
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
                <span>5,000+ Clients Served</span>
                <span aria-hidden="true" className="text-slate-300">
                  •
                </span>
                <Link
                  href="/ac-services-trivandrum/"
                  prefetch
                  className="font-semibold text-[#0A4DA3] hover:underline"
                >
                  View Full Services &amp; Areas &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. BALANCED ARCHITECTURAL TRUST STATISTICS STRIP */}
      <section aria-label="Cool Care service statistics" className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-slate-200 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {TRUST_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-6 text-center sm:py-7 lg:px-6 ${
                  idx % 2 === 1 ? "border-l border-slate-200 lg:border-l-0" : ""
                }`}
              >
                <p className="font-heading text-2xl font-bold tracking-tight text-[#0A4DA3] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0A274D]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. QUICK REPAIR CHECKLIST */}
      <section className="border-b border-slate-200 bg-[#F4F8FC] py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <QuickRepairChecklist />
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW — 4 PHOTO CARDS + COMPACT SPECIALIZED LINKS */}
      <section id="services" className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                Our Services
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                AC Repair, Cleaning, Gas Filling &amp; Installation
              </h2>
            </div>
            <Link
              href="/ac-services-trivandrum/"
              prefetch
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0A4DA3] hover:text-[#0A274D]"
            >
              <span>Full service guide &amp; 11 brands</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 4 Core Services with Real Photography */}
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service) => (
              <Link
                key={service.id}
                href={`/ac-services-trivandrum/#${service.id}`}
                prefetch
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-75 hover:border-[#0A4DA3]/50"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={`object-cover ${service.imageFocalClass ?? "object-center"}`}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center gap-2 text-[#0A4DA3]">
                      <ServiceIcon name={service.iconName} className="h-4 w-4 shrink-0" />
                      <h3 className="text-base font-bold text-[#0A274D] group-hover:text-[#0A4DA3]">
                        {service.shortTitle}
                      </h3>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {service.summary}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0A4DA3]">
                    <span>See details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* 4 Specialized Services — Compact Quick Strip */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {specializedServices.map((service) => (
              <Link
                key={service.id}
                href={`/ac-services-trivandrum/#${service.id}`}
                prefetch
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-3.5 transition-colors duration-75 hover:border-[#0A4DA3]/50 hover:bg-white"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0A4DA3] ring-1 ring-slate-200">
                    <ServiceIcon name={service.iconName} className="h-4 w-4" />
                  </div>
                  <h3 className="truncate text-sm font-bold text-[#0A274D] group-hover:text-[#0A4DA3]">
                    {service.shortTitle}
                  </h3>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#0A4DA3]" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/ac-services-trivandrum/"
              prefetch
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0A274D] px-6 text-sm font-semibold text-white transition-colors duration-75 hover:bg-[#0A4DA3] sm:w-auto"
            >
              <span>Explore Full Service Guide, Troubleshooting &amp; Brands</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3B. OFFICIAL COOL CARE VIDEO SHOWCASE */}
      <VideoShowcase />

      {/* 4. WHY CHOOSE COOL CARE & GOOGLE FEEDBACK */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Photo + Short Intro + Google Review CTA */}
            <div className="min-w-0 lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                <Image
                  src="/images/coolcare-emblem.png"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className="h-5.5 w-5.5 shrink-0"
                />
                <span>Why Cool Care • 5,000+ Clients</span>
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                Honest Diagnosis &amp; Dependable Local AC Service
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Clear inspection findings and upfront charges before any repair—supporting
                homes and commercial spaces 24/7 across Thiruvananthapuram.
              </p>

              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/ac-deep-cleaning-service.jpg"
                    alt="Cool Care technician performing split AC indoor coil deep cleaning in Thiruvananthapuram"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_CONFIG.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0A274D] px-4 text-sm font-semibold text-white transition-colors duration-75 hover:bg-[#0A4DA3]"
                >
                  <span>View / Leave a Google Review</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: 6 Structured Benefits */}
            <div className="min-w-0 lg:col-span-7">
              <div className="grid gap-5 sm:grid-cols-2">
                {WHY_CHOOSE_POINTS.map((item, idx) => (
                  <div
                    key={item.title}
                    className="border-t border-slate-200 pt-3.5"
                  >
                    <span className="text-xs font-bold text-[#0A4DA3]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0A274D]">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICE ZONES COVERAGE */}
      <section
        id="service-areas"
        className="border-y border-slate-200 bg-[#F4F8FC] py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                Service Coverage
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                AC Service Across All Locations in Thiruvananthapuram District
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Need an AC technician near you? Operating 24/7 from Sreekariyam with
                district-wide doorstep coverage across{" "}
                <strong className="font-semibold text-[#0A274D]">
                  {CONFIRMED_MAIN_AREAS.slice(1).join(", ")}
                </strong>{" "}
                and 200+ wards, towns, and panchayats across all 6 taluks.
              </p>
            </div>
            <Link
              href="/ac-services-trivandrum/#areas-we-serve"
              prefetch
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg bg-[#0A274D] px-5 text-sm font-semibold text-white transition-colors duration-75 hover:bg-[#0A4DA3]"
            >
              <span>Search All 200+ Places</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COVERAGE_TABLE_ROWS.map((row) => (
              <Link
                key={row.zone}
                href="/ac-services-trivandrum/#areas-we-serve"
                prefetch
                className="group rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-75 hover:border-[#0A4DA3]/50"
              >
                <div className="flex items-center gap-2 text-[#0A4DA3]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-[#0A274D] group-hover:text-[#0A4DA3]">
                    {row.zone}
                  </h3>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {row.primaryHubs}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS (ENGLISH + MALAYALAM) */}
      <section id="faqs" className="border-t border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
              FAQs • English &amp; മലയാളം
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Quick answers on home AC service, gas filling &amp; repair in Trivandrum (വീട്ടിൽ AC സർവീസ്).
            </p>
          </div>

          <div className="mt-7">
            <FaqAccordion items={HOME_FAQS} showLanguageFilter />
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CONTACT & SERVICE-AREA MAP */}
      <section
        id="contact-map"
        className="border-t border-slate-200 bg-[#F4F8FC] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                <Image
                  src="/images/coolcare-emblem.png"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className="h-5.5 w-5.5 shrink-0"
                />
                <span>24/7 Support • Direct Contact</span>
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                Need AC Repair or Servicing in Thiruvananthapuram?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Contact Cool Care 24/7 for home AC repair, deep cleaning, gas filling,
                installation, piping, or commercial maintenance.
              </p>

              <ul className="mt-5 space-y-2.5 border-y border-slate-200 py-4 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#0A4DA3]" aria-hidden="true" />
                  <span className="font-semibold text-[#0A274D]">
                    {BUSINESS_CONFIG.phoneDisplay}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#1FA855]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.operatingHoursLabel}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#0A4DA3]" aria-hidden="true" />
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    className="break-all hover:text-[#0A4DA3] hover:underline"
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 shrink-0 text-[#E1306C]" aria-hidden="true" />
                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-[#0A4DA3] hover:underline"
                  >
                    {BUSINESS_CONFIG.instagramHandle}
                  </a>
                </li>
              </ul>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <CallButton
                  label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
                  trackingLabel="home_bottom_call"
                  variant="primary"
                  size="lg"
                  className="w-full"
                />
                <WhatsAppButton
                  label="WhatsApp Booking"
                  trackingLabel="home_bottom_whatsapp"
                  size="lg"
                  className="w-full"
                />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                <iframe
                  title="Cool Care AC Service Coverage Map – Thiruvananthapuram, Kerala"
                  src="https://www.google.com/maps?q=Thiruvananthapuram,Kerala,India&output=embed"
                  width="100%"
                  height="300"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-[#F8FBFF] px-4 py-3 text-xs text-slate-700">
                  <span className="font-medium">
                    Service Area: All Locations in Thiruvananthapuram District (24/7)
                  </span>
                  <Link
                    href="/ac-services-trivandrum/"
                    prefetch
                    className="font-semibold text-[#0A4DA3] hover:underline"
                  >
                    See All Services &amp; Areas &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
