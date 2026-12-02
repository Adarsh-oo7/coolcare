import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Star,
  ExternalLink,
  Home,
  Building2,
  ThermometerSnowflake,
  Droplets,
  Wrench,
  Clock,
  Phone,
  Mail,
  Instagram,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  CONFIRMED_MAIN_AREAS,
  COVERAGE_TABLE_ROWS,
  CUSTOMER_INTENTS,
  HOME_FAQS,
  SERVICE_PROCESS_STEPS,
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
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: `${BUSINESS_CONFIG.siteUrl}/`,
  },
  twitter: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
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

              <h1 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-[#0A274D] sm:text-4xl lg:text-[2.85rem]">
                Stay Cool. We&apos;ve Got Your{" "}
                <span className="text-[#0A4DA3]">Comfort Covered.</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base lg:text-[17px]">
                Reliable 24/7 AC repair, deep cleaning, gas filling, copper piping,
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

      {/* 2. QUICK DIAGNOSTIC PATHS & CHECKLIST */}
      <section className="border-b border-slate-200 bg-[#F4F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {CUSTOMER_INTENTS.map((intent, idx) => (
              <div
                key={intent.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00449E]">
                    {idx === 0 && (
                      <ThermometerSnowflake className="h-4 w-4 text-[#0A4DA3]" aria-hidden="true" />
                    )}
                    {idx === 1 && (
                      <Droplets className="h-4 w-4 text-[#0A4DA3]" aria-hidden="true" />
                    )}
                    {idx === 2 && (
                      <Wrench className="h-4 w-4 text-[#0A4DA3]" aria-hidden="true" />
                    )}
                    <span>{intent.eyebrow}</span>
                  </div>
                  <h2 className="mt-2.5 text-lg font-bold text-[#0A274D]">
                    {intent.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {intent.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link
                    href={intent.href}
                    prefetch
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A4DA3] hover:text-[#0A274D]"
                  >
                    <span>{intent.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <QuickRepairChecklist className="mt-6" />
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW — EDITORIAL PHOTO + SPECIALIZED ROW */}
      <section id="services" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                Complete AC Solutions
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                AC Repair, Cleaning, Gas Filling &amp; Installation in Trivandrum
              </h2>
            </div>
            <Link
              href="/ac-services-trivandrum/"
              prefetch
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0A4DA3] hover:text-[#0A274D]"
            >
              <span>View all service specs &amp; brands</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 4 Core Services with Real Photography */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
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
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={`object-cover ${service.imageFocalClass ?? "object-center"}`}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-[#0A4DA3]">
                      <ServiceIcon name={service.iconName} className="h-4.5 w-4.5" />
                      <h3 className="text-base font-bold text-[#0A274D] group-hover:text-[#0A4DA3] sm:text-lg">
                        {service.shortTitle}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0A4DA3]">
                    <span>See {service.shortTitle} checklist</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* 4 Specialized Services Row */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specializedServices.map((service) => (
              <Link
                key={service.id}
                href={`/ac-services-trivandrum/#${service.id}`}
                prefetch
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FBFF] p-5 transition-colors duration-75 hover:border-[#0A4DA3]/50 hover:bg-white"
              >
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#0A4DA3] ring-1 ring-slate-200">
                    <ServiceIcon name={service.iconName} className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#0A274D] group-hover:text-[#0A4DA3]">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {service.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0A4DA3]">
                  <span>View details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/ac-services-trivandrum/"
              prefetch
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0A274D] px-6 text-sm font-semibold text-white transition-colors duration-75 hover:bg-[#0A4DA3] sm:w-auto sm:text-base"
            >
              <span>Explore Full Service Guide, Brands &amp; Areas</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3B. OFFICIAL COOL CARE VIDEO SHOWCASE */}
      <VideoShowcase />

      {/* 4. WHY CHOOSE COOL CARE & 3-STEP WORKFLOW */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Editorial Narrative + Photo */}
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                Why Cool Care
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                Honest Diagnosis &amp; Dependable Local AC Service
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                When your AC stops cooling in Kerala&apos;s heat, you want clear answers
                and lasting workmanship—not guesswork or hidden charges. Having served
                over <strong className="font-semibold text-[#0A274D]">5,000+ homes and businesses</strong>,
                Cool Care focuses on transparent, 24/7 support across Thiruvananthapuram.
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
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

              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0A274D]">
                    <Home className="h-4 w-4 text-[#0A4DA3]" aria-hidden="true" />
                    <span>Residential Homes</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Houses, flats &amp; villas: split or window repair, cleaning, gas filling &amp; shifting.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0A274D]">
                    <Building2 className="h-4 w-4 text-[#0A4DA3]" aria-hidden="true" />
                    <span>Commercial Spaces</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Offices, shops &amp; clinics: Cassette, Ductable, Centralised &amp; Tower AC care.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: 6 Structured Benefits + 3-Step Workflow */}
            <div className="min-w-0 lg:col-span-7">
              <div className="grid gap-6 sm:grid-cols-2">
                {WHY_CHOOSE_POINTS.map((item, idx) => (
                  <div
                    key={item.title}
                    className="border-t border-slate-200 pt-4"
                  >
                    <span className="text-xs font-bold text-[#0A4DA3]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0A274D]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-xl border border-slate-200 bg-[#F4F8FC] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                  How Our Service Visit Works
                </p>
                <div className="mt-4 grid gap-5 sm:grid-cols-3">
                  {SERVICE_PROCESS_STEPS.map((item) => (
                    <div key={item.step}>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0A274D] text-xs font-bold text-white">
                        {item.step}
                      </span>
                      <h4 className="mt-2.5 text-sm font-bold text-[#0A274D]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICE ZONES COVERAGE */}
      <section
        id="service-areas"
        className="border-y border-slate-200 bg-[#F4F8FC] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                Service Coverage
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                AC Service Across All Locations in Thiruvananthapuram District
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Complete district-wide doorstep coverage across{" "}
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

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COVERAGE_TABLE_ROWS.map((row) => (
              <Link
                key={row.zone}
                href="/ac-services-trivandrum/#areas-we-serve"
                prefetch
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-75 hover:border-[#0A4DA3]/50"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#0A4DA3]">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#0A274D] group-hover:text-[#0A4DA3]">
                      {row.zone}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {row.primaryHubs}
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-slate-500">
                    {row.serviceHighlight}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0A4DA3]">
                  <span>Check wards</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRUST & GOOGLE BUSINESS FEEDBACK */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FBFF] p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                  <Star
                    className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                    aria-hidden="true"
                  />
                  <span>5,000+ Clients Served • Google Feedback</span>
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                  Trusted by Homes &amp; Businesses Across Trivandrum
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Cool Care has built its reputation across Thiruvananthapuram through
                  clean workmanship, clear explanations before repair, and transparent
                  service charges. Share your genuine experience on Google Business Profile.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={BUSINESS_CONFIG.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0A274D] px-5 text-sm font-semibold text-white transition-colors duration-75 hover:bg-[#0A4DA3] sm:w-auto"
                  >
                    <span>View / Leave a Google Review</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                  <WhatsAppButton
                    label="Ask About Your AC Issue"
                    trackingLabel="reviews_section_whatsapp"
                    variant="outline"
                    size="md"
                    className="w-full sm:w-auto"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-5">
                {[
                  {
                    label: "5,000+ Completed Visits",
                    text: "Hands-on experience across split, window, and commercial ACs.",
                  },
                  {
                    label: "Before-Repair Clarity",
                    text: "Findings explained clearly before replacing parts or refilling gas.",
                  },
                  {
                    label: "Leak-First Gas Filling",
                    text: "Manifold gauge pressure check and leak tracing before charging.",
                  },
                  {
                    label: "English & മലയാളം",
                    text: `Speak directly at ${BUSINESS_CONFIG.phoneDisplay} in English or Malayalam.`,
                  },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <p className="text-sm font-bold text-[#0A274D]">{card.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {card.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS (ENGLISH + MALAYALAM) */}
      <section id="faqs" className="border-t border-slate-200 bg-[#F4F8FC] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
              FAQs • English &amp; മലയാളം
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
              Frequently Asked Questions About AC Service in Trivandrum
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Common questions about home AC repair, gas filling, cleaning, and service
              areas across Thiruvananthapuram (വീട്ടിൽ AC സർവീസ് &amp; എസി റിപ്പയർ
              തിരുവനന്തപുരം).
            </p>
          </div>

          <div className="mt-8">
            <FaqAccordion items={HOME_FAQS} showLanguageFilter />
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CONTACT & SERVICE-AREA MAP */}
      <section
        id="contact-map"
        className="border-t border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                24/7 Support • Direct Contact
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
