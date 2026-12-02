import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Star,
  ExternalLink,
  Home,
  Building2,
  ThermometerSnowflake,
  Droplets,
  Wrench,
  Sparkles,
  Users,
  Clock,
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

      {/* 1. HERO SECTION — Full Light-Blue Theme with Clearly Visible HVAC Background */}
      <section className="relative overflow-hidden border-b border-sky-200/90 bg-[#E6F3FF]">
        {/* Full-Bleed Background Photograph (Upper-Right Focal Framing) */}
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/ac-service-trivandrum-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[75%_18%] opacity-75 sm:opacity-85"
          />
          {/* Directional Light-Blue Scrim: Readable Left Text, Clear Photo on Right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#EAF5FF]/88 via-[#E4F2FF]/64 to-[#CFE7FF]/28" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#EAF4FF]/65 via-transparent to-[#E5F2FF]/25" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Left Column */}
            <div className="min-w-0 lg:col-span-7">
              {/* Top Credibility Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/90 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#15803D] shadow-2xs">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#1FA855]" aria-hidden="true" />
                  <span>24/7 Available</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/80 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#00449E] shadow-2xs">
                  <Users className="h-3.5 w-3.5 shrink-0 text-[#1FA855]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.clientsServed} Clients Served</span>
                </span>
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-sky-200 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#123B68] shadow-2xs">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00449E]" aria-hidden="true" />
                  <span className="truncate">
                    Thiruvananthapuram (Trivandrum) &amp; Nearby Towns
                  </span>
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#0A274D] sm:mt-5 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.14]">
                AC Repair &amp; Service in Thiruvananthapuram (Trivandrum) –{" "}
                <span className="text-[#00449E]">24/7 Reliable AC Care</span>
              </h1>

              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-800 sm:mt-4 sm:text-base lg:text-lg">
                Trusted by{" "}
                <strong className="font-bold text-[#0A274D]">
                  {BUSINESS_CONFIG.clientsServed} residential &amp; commercial clients
                </strong>{" "}
                across Trivandrum. Cool Care provides 24/7 doorstep{" "}
                <strong className="font-semibold text-[#0A274D]">
                  AC repair, deep cleaning, installation, uninstallation, AC copper piping,
                  R32/R410A/R22 gas filling &amp; AC AMC services
                </strong>{" "}
                with warranty support across{" "}
                <strong className="font-semibold text-[#0A274D]">all companies</strong>.
              </p>

              {/* Hero CTAs — Equal-Size Responsive Buttons */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:max-w-[560px] sm:grid-cols-2">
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

              {/* Clean Trust Highlights Grid */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  "24/7 Emergency & Doorstep AC Support",
                  "Warranty-Backed Service for All Companies",
                  "Split, Window, Cassette, Ductable & Tower AC",
                  "AC Piping, Gas Filling & AMC Specialists",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 rounded-xl border border-sky-200/90 bg-white/95 px-3.5 py-2.5 text-xs font-semibold text-[#123B68] shadow-2xs sm:text-sm"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#1FA855]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Right Column: Booking Card */}
            <div id="book-service" className="min-w-0 lg:col-span-5">
              <BookingForm compact />
              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs font-medium text-slate-700">
                <span>24/7 Available</span>
                <span aria-hidden="true" className="text-sky-500">
                  •
                </span>
                <span>Doorstep Home Visits</span>
                <span aria-hidden="true" className="text-sky-500">
                  •
                </span>
                <Link
                  href="/ac-services-trivandrum/"
                  className="font-bold text-[#00449E] underline decoration-[#FF9B37] decoration-2 underline-offset-4 hover:text-[#123B68]"
                >
                  Explore All Services &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* 5,000+ Clients & Coverage Proof Bar */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
            {TRUST_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-sky-200/90 bg-white/95 p-4 text-center shadow-xs sm:p-5"
              >
                <p className="font-heading text-2xl font-extrabold text-[#00449E] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-bold text-[#0A274D] sm:text-sm">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600 sm:text-xs">
                  {stat.sublabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. THREE CUSTOMER INTENT STRIP */}
      <section className="border-b border-sky-200/80 bg-[#E4F1FF] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {CUSTOMER_INTENTS.map((intent, idx) => (
              <div
                key={intent.id}
                className="flex flex-col justify-between rounded-2xl border border-sky-200/80 bg-white/95 p-5 shadow-xs transition-all hover:border-sky-300 hover:shadow-md sm:p-6"
              >
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF4FF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#123B68]">
                    {idx === 0 && (
                      <ThermometerSnowflake
                        className="h-3.5 w-3.5 text-[#FF9B37]"
                        aria-hidden="true"
                      />
                    )}
                    {idx === 1 && (
                      <Droplets
                        className="h-3.5 w-3.5 text-[#00449E]"
                        aria-hidden="true"
                      />
                    )}
                    {idx === 2 && (
                      <Wrench
                        className="h-3.5 w-3.5 text-[#123B68]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{intent.eyebrow}</span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-[#0A274D]">
                    {intent.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {intent.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-sky-100 pt-4">
                  <Link
                    href={intent.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00449E] hover:text-[#123B68]"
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

      {/* 3. SERVICES AT A GLANCE (Links to Full Specs on Page 2) */}
      <section
        id="services"
        className="bg-gradient-to-b from-[#EAF4FF] via-[#F2F8FF] to-[#EAF4FF] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E] ring-1 ring-sky-200/80">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Complete AC Solutions</span>
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl lg:text-4xl">
                Our AC Repair &amp; Servicing Solutions in Trivandrum
              </h2>
            </div>
            <Link
              href="/ac-services-trivandrum/"
              prefetch
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#00449E] hover:text-[#0A274D]"
            >
              <span>Full service details &amp; brands</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={`/ac-services-trivandrum/#${service.id}`}
                prefetch
                className="group flex flex-col justify-between rounded-2xl border border-sky-200/80 bg-white p-5 shadow-xs transition-colors duration-75 hover:border-[#00449E]/50 hover:bg-[#F9FCFF]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#00449E] ring-1 ring-sky-200/60">
                    <ServiceIcon name={service.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#0A274D] group-hover:text-[#00449E]">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {service.summary}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#00449E]">
                  <span>View {service.shortTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/ac-services-trivandrum/"
              prefetch
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#123B68] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#123B68]/20 transition-colors duration-75 hover:bg-[#0A274D] sm:w-auto sm:text-base"
            >
              <span>Explore Full Service Guide, Brands &amp; Areas</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3B. OFFICIAL COOL CARE VIDEO SHOWCASE */}
      <VideoShowcase />

      {/* 4. WHY CHOOSE COOL CARE + REAL-WORK PHOTO SHOWCASE */}
      <section className="border-y border-sky-200/80 bg-[#F4F9FF] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#123B68]">
                <ShieldCheck className="h-4 w-4 text-[#FF9B37]" aria-hidden="true" />
                <span>Why 5,000+ Clients Choose Cool Care</span>
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                Honest Diagnosis &amp; Dependable Local AC Service
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                When your AC stops cooling in Kerala&apos;s heat, you want clear answers
                and lasting workmanship—not guesswork or hidden charges. Having served
                over <strong className="font-semibold text-[#0A274D]">5,000+ homes and businesses</strong>,
                Cool Care focuses on transparent, 24/7 support across Thiruvananthapuram.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-sky-200/80 bg-white p-4">
                  <div className="flex items-center gap-2">
                    <Home className="h-4 w-4 text-[#00449E]" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#0A274D]">Residential Homes</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Houses, flats &amp; villas: split or window repair, cleaning, gas filling &amp; shifting.
                  </p>
                </div>
                <div className="rounded-xl border border-sky-200/80 bg-white p-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#00449E]" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#0A274D]">Commercial Spaces</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Offices, shops &amp; clinics: Cassette, Ductable, Centralised &amp; Tower AC care.
                  </p>
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-sky-200 bg-white p-2 shadow-xs">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAF4FF]">
                  <Image
                    src="/images/ac-deep-cleaning-service.jpg"
                    alt="Cool Care technician performing split AC indoor coil deep cleaning in Thiruvananthapuram"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-sky-200/90 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
              <div className="grid gap-6 sm:grid-cols-2">
                {WHY_CHOOSE_POINTS.map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF4FF] text-[#00449E]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0A274D] sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 3-Step Transparent AC Service Process */}
              <div className="mt-8 border-t border-sky-100 pt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#00449E]">
                  How Cool Care Works — 3 Simple Steps
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {SERVICE_PROCESS_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-2xl border border-sky-100 bg-[#F4F9FF] p-4"
                    >
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#123B68] text-xs font-bold text-white">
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

      {/* 5. SERVICE ZONES OVERVIEW (Full Locality Explorer Lives on Page 2) */}
      <section id="service-areas" className="bg-[#EAF4FF] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E] ring-1 ring-sky-200/80">
                Wide Local Coverage
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl lg:text-4xl">
                Serving Thiruvananthapuram &amp; Nearby Towns 24/7
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
                Doorstep coverage across{" "}
                <strong className="font-semibold text-slate-800">
                  {CONFIRMED_MAIN_AREAS.slice(1).join(", ")}
                </strong>{" "}
                and 100+ residential wards.
              </p>
            </div>
            <Link
              href="/ac-services-trivandrum/#areas-we-serve"
              prefetch
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-[#123B68] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-75 hover:bg-[#0A274D]"
            >
              <span>Search All 100+ Localities</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {COVERAGE_TABLE_ROWS.map((row) => (
              <Link
                key={row.zone}
                href="/ac-services-trivandrum/#areas-we-serve"
                prefetch
                className="group flex flex-col justify-between rounded-2xl border border-sky-200/80 bg-white p-4 shadow-2xs transition-colors duration-75 hover:border-[#00449E]/40"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#00449E]">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#0A274D] group-hover:text-[#00449E]">
                      {row.zone}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {row.primaryHubs}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#00449E]">
                  <span>Check wards</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GOOGLE REVIEWS & 5,000+ CLIENTS TRUST SECTION */}
      <section className="border-y border-sky-200/80 bg-gradient-to-r from-[#DCEEFF] via-[#E6F3FF] to-[#DCEEFF] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-sky-200/80 bg-white p-6 shadow-sm sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200/70">
                  <Star
                    className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                    aria-hidden="true"
                  />
                  <span>5,000+ Clients Served • Verified Google Feedback</span>
                </div>
                <h2 className="mt-3 text-2xl font-extrabold text-[#0A274D] sm:text-3xl">
                  Trusted by Over 5,000 Homes &amp; Businesses in Trivandrum
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Cool Care has built its reputation across Thiruvananthapuram through
                  clean workmanship, clear explanations before repair, and transparent
                  service charges. Have we recently serviced your AC? Share your genuine
                  experience on our Google Business Profile.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={BUSINESS_CONFIG.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#123B68] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A274D] sm:w-auto"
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
                    text: "Proven hands-on track record across split, window, and commercial ACs.",
                  },
                  {
                    label: "Before-Repair Clarity",
                    text: "Problem explained clearly before replacing parts or refilling refrigerant.",
                  },
                  {
                    label: "Leak-First Gas Filling",
                    text: "We test pressure and trace leaks before refilling AC refrigerant gas.",
                  },
                  {
                    label: "Direct Local Support",
                    text: `Speak directly by phone or WhatsApp at ${BUSINESS_CONFIG.phoneDisplay} in English or Malayalam.`,
                  },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-2xl border border-sky-100 bg-[#F4F9FF] p-4"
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

      {/* 7. FREQUENTLY ASKED QUESTIONS (ENGLISH + MALAYALAM / MANGLISH) */}
      <section id="faqs" className="bg-[#EAF4FF] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E] ring-1 ring-sky-200/80">
              FAQs • English &amp; മലയാളം
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0A274D] sm:text-3xl">
              Frequently Asked Questions About AC Service in Trivandrum
            </h2>
            <p className="mt-3 text-sm text-slate-700 sm:text-base">
              Answers to common questions about home AC repair, gas filling, cleaning,
              and service areas across Thiruvananthapuram (വീട്ടിൽ AC സർവീസ് &amp; എസി
              റിപ്പയർ തിരുവനന്തപുരം).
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
        className="border-t border-sky-300/70 bg-[#DCEEFF] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold text-[#00449E] shadow-2xs">
                24/7 Available • 5,000+ Clients Served
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                Need AC Repair or Servicing in Thiruvananthapuram?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                Contact Cool Care 24/7 for home AC repair, deep cleaning, gas filling,
                installation, piping, or commercial maintenance.
              </p>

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
              <div className="overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm">
                <iframe
                  title="Cool Care AC Service Coverage Map – Thiruvananthapuram, Kerala"
                  src="https://www.google.com/maps?q=Thiruvananthapuram,Kerala,India&output=embed"
                  width="100%"
                  height="280"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky-100 bg-[#F7FBFF] px-4 py-2.5 text-xs text-slate-700">
                  <span className="font-medium">
                    Service Area: Thiruvananthapuram &amp; Nearby Towns (24/7)
                  </span>
                  <Link
                    href="/ac-services-trivandrum/"
                    prefetch
                    className="font-bold text-[#00449E] hover:underline"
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
