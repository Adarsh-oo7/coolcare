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
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  AC_TYPES_SUPPORTED,
  CONFIRMED_MAIN_AREAS,
  CUSTOMER_INTENTS,
  HOME_FAQS,
  LOCAL_SERVICE_HIGHLIGHTS,
  SERVICES,
  TRUST_STATS,
  WHY_CHOOSE_POINTS,
} from "@/data/seo-data";
import { buildFaqSchema, buildVideoSchema, buildWebPageSchema } from "@/lib/schema";
import { CallButton, WhatsAppButton } from "@/components/ActionButtons";
import { BookingForm } from "@/components/BookingForm";
import { LocalityExplorer } from "@/components/LocalityExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServiceIcon } from "@/components/ServiceIcon";
import { VideoShowcase } from "@/components/VideoShowcase";

const HOME_TITLE = "AC Service & Repair in Trivandrum | 5,000+ Clients | Cool Care";
const HOME_DESCRIPTION =
  "Trusted by 5,000+ clients in Thiruvananthapuram. AC repair, installation, uninstallation, AC piping, gas filling & AC AMC for Split, Window, Cassette, Ductable, Centralised & Tower AC (all companies). Call +91 99475 05260.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  keywords: [
    "AC service in Trivandrum",
    "AC repair in Trivandrum",
    "AC service centre Thiruvananthapuram",
    "AC home service Trivandrum",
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

      {/* 1. HERO SECTION — Full Light-Blue Theme with Clearly Visible Subtle HVAC Background */}
      <section className="relative overflow-hidden border-b border-sky-200/90 bg-[#E6F3FF]">
        {/* Subtle Full-Bleed Background Photograph (Upper-Right Focal Framing) */}
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/ac-service-trivandrum-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[75%_18%] opacity-40 sm:opacity-45"
          />
          {/* Balanced Light-Blue Translucent Gradient so the Photo Shines Through Clearly */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#EAF5FF]/90 via-[#E4F2FF]/78 to-[#CFE7FF]/58" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#EAF4FF]/92 via-transparent to-[#E5F2FF]/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Left Column */}
            <div className="min-w-0 lg:col-span-7">
              {/* Top Credibility Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/80 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#00449E] shadow-2xs">
                  <Users className="h-3.5 w-3.5 shrink-0 text-[#1FA855]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.clientsServed} Clients Served</span>
                </span>
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-sky-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#123B68] shadow-2xs">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00449E]" aria-hidden="true" />
                  <span className="truncate">
                    Thiruvananthapuram (Trivandrum) &amp; Nearby Towns
                  </span>
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#0A274D] sm:mt-5 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                AC Repair &amp; Service in Thiruvananthapuram –{" "}
                <span className="text-[#00449E]">Reliable Home AC Service</span>
              </h1>

              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-800 sm:mt-4 sm:text-base lg:text-lg">
                Trusted by{" "}
                <strong className="font-bold text-[#0A274D]">
                  {BUSINESS_CONFIG.clientsServed} residential &amp; commercial clients
                </strong>{" "}
                across Trivandrum. Cool Care provides{" "}
                <strong className="font-semibold text-[#0A274D]">
                  AC repair, installation, uninstallation, AC piping, gas filling &amp;
                  AC AMC services
                </strong>{" "}
                for Split, Window, Cassette, Ductable, Centralised &amp; Tower ACs across{" "}
                <strong className="font-semibold text-[#0A274D]">all companies</strong>.
              </p>

              {/* Hero CTAs */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <WhatsAppButton
                  label="Book AC Service on WhatsApp"
                  trackingLabel="hero_whatsapp"
                  size="lg"
                  className="w-full sm:w-auto"
                />
                <CallButton
                  label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
                  trackingLabel="hero_call"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                />
              </div>

              {/* Clean Trust Highlights Grid */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  "5,000+ Clients Served Across Trivandrum",
                  "Service & Maintenance for All Companies",
                  "Split, Window, Cassette, Ductable & Tower AC",
                  "AC Piping, Gas Filling & AMC Specialists",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 rounded-xl border border-sky-200/90 bg-white/92 px-3.5 py-2.5 text-xs font-semibold text-[#123B68] shadow-2xs backdrop-blur-xs sm:text-sm"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#1FA855]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Full-Frame 16:9 Featured Visual Showcase (Zero Head/AC Cropping!) */}
              <div className="mt-6 overflow-hidden rounded-2xl border border-sky-200 bg-white p-2.5 shadow-md shadow-[#123B68]/10">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#EAF4FF]">
                  <Image
                    src="/images/ac-service-trivandrum-hero.jpg"
                    alt="Cool Care technician inspecting a wall-mounted split air conditioner in a Thiruvananthapuram home"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-cover object-top"
                  />
                  {/* Subtle Bottom Caption Badge */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A274D]/85 via-[#0A274D]/35 to-transparent px-3.5 pb-3 pt-8 sm:px-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#00449E] shadow-xs sm:text-xs">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#1FA855]" aria-hidden="true" />
                        <span>5,000+ Clients Served</span>
                      </span>
                      <span className="text-[11px] font-medium text-white sm:text-xs">
                        Doorstep Home &amp; Commercial AC Service
                      </span>
                    </div>
                  </div>
                </div>
                <div className="px-1.5 pb-1 pt-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#00449E]">
                    Residential &amp; Commercial HVAC Care
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Serving city wards &amp; nearby towns including{" "}
                    <strong className="font-semibold text-[#123B68]">
                      Kazhakkoottam, Pattom, Kowdiar, Karamana, Attingal, Venjaramoodu,
                      Varkala &amp; Killimanoor
                    </strong>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Right Column: Booking Card + Trust Stats */}
            <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28">
              <BookingForm compact />
              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs font-medium text-slate-700">
                <span>5,000+ Satisfied Clients</span>
                <span aria-hidden="true" className="text-sky-500">
                  •
                </span>
                <span>Doorstep Home Visits</span>
                <span aria-hidden="true" className="text-sky-500">
                  •
                </span>
                <Link
                  href="/ac-services-trivandrum"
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
                className="rounded-2xl border border-sky-200/90 bg-white/92 p-4 text-center shadow-xs backdrop-blur-xs sm:p-5"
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
        </div>
      </section>

      {/* 3. MAIN AC SERVICES OVERVIEW WITH PERFECTLY FRAMED 4:3 PHOTOS */}
      <section
        id="services"
        className="bg-gradient-to-b from-[#EAF4FF] via-[#E5F2FF] to-[#EAF4FF] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E] ring-1 ring-sky-200/80">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Complete AC Solutions</span>
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0A274D] sm:text-3xl lg:text-4xl">
              Our AC Repair &amp; Servicing Solutions in Trivandrum
            </h2>
            <p className="mt-3 text-sm text-slate-700 sm:text-base">
              Whether your AC is not cooling, leaking water, due for split AC deep
              cleaning, or needs safe installation and shifting, Cool Care brings
              5,000+ jobs of hands-on residential and commercial experience.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-sky-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-lg hover:shadow-[#123B68]/10"
              >
                {/* Perfectly Framed 4:3 Photo (Zero Cut-off Heads or AC Units) */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF4FF]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#00449E] ring-1 ring-sky-200/60">
                      <ServiceIcon name={service.iconName} className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0A274D]">
                      {service.shortTitle}
                    </h3>
                  </div>

                  <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {service.summary}
                  </p>

                  <p className="mt-3 rounded-lg bg-[#F0F7FF] px-3 py-2 text-[11px] font-medium text-[#123B68] sm:text-xs">
                    {service.localNote}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-sky-100 pt-3.5">
                    <Link
                      href={`/ac-services-trivandrum/#${service.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#123B68] hover:text-[#00449E] sm:text-sm"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <WhatsAppButton
                      label="Book Now"
                      message={service.whatsappPrompt}
                      trackingLabel={`home_service_${service.id}`}
                      service={service.shortTitle}
                      variant="subtle"
                      size="sm"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* All AC Types & All Companies Serviced Showcase */}
          <div className="mt-10 rounded-3xl border border-sky-200/90 bg-white/95 p-6 shadow-sm sm:p-8">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#EAF4FF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E]">
                  Service &amp; Maintenance for All Companies
                </span>
                <h3 className="mt-2 text-lg font-extrabold text-[#0A274D] sm:text-2xl">
                  All AC Types Serviced Across Thiruvananthapuram
                </h3>
              </div>
              <Link
                href="/ac-services-trivandrum/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00449E] hover:text-[#0A274D]"
              >
                <span>View complete service guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {AC_TYPES_SUPPORTED.map((unit) => (
                <div
                  key={unit.name}
                  className="rounded-2xl border border-sky-100 bg-[#F4F9FF] p-4"
                >
                  <p className="flex items-center gap-2 text-sm font-bold text-[#0A274D]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1FA855]" aria-hidden="true" />
                    <span>{unit.name}</span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {unit.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/ac-services-trivandrum"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#123B68] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#123B68]/20 transition-colors hover:bg-[#0A274D] sm:w-auto sm:text-base"
            >
              <span>Explore Full AC Services, Troubleshooting &amp; Areas</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3B. OFFICIAL COOL CARE VIDEO SHOWCASE */}
      <VideoShowcase />

      {/* 4. WHY CHOOSE COOL CARE + REAL-WORK PHOTO SHOWCASE */}
      <section className="bg-cooling-dots border-y border-sky-200/80 bg-[#DCEEFF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#123B68] shadow-2xs">
                <ShieldCheck className="h-4 w-4 text-[#FF9B37]" aria-hidden="true" />
                <span>Why 5,000+ Clients Choose Cool Care</span>
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#0A274D] sm:text-3xl">
                Honest Diagnosis &amp; Dependable Local AC Service
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                When your AC stops cooling in Kerala&apos;s heat, you want clear answers
                and lasting workmanship—not guesswork or hidden charges. Having served
                over <strong className="text-[#0A274D]">5,000+ homes and businesses</strong>,
                Cool Care focuses on transparent, respectful service across
                Thiruvananthapuram.
              </p>

              {/* Residential & Commercial Split Box */}
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-xl border border-sky-200/80 bg-white p-4 shadow-2xs">
                  <Home className="h-5 w-5 text-[#00449E]" aria-hidden="true" />
                  <h3 className="mt-2 text-sm font-bold text-[#0A274D]">
                    Residential Homes
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Houses, flats &amp; villas needing split or window AC repair, cleaning,
                    gas filling, or shifting.
                  </p>
                </div>
                <div className="rounded-xl border border-sky-200/80 bg-white p-4 shadow-2xs">
                  <Building2 className="h-5 w-5 text-[#00449E]" aria-hidden="true" />
                  <h3 className="mt-2 text-sm font-bold text-[#0A274D]">
                    Commercial Spaces
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Offices, retail shops, clinics &amp; commercial buildings requiring
                    scheduled upkeep or breakdown fixes.
                  </p>
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-sky-200 bg-white p-2 shadow-sm">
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

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_POINTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-sky-200/80 bg-white/95 p-5 shadow-xs transition-shadow hover:shadow-md sm:p-6"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#00449E]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#0A274D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICE LOCATIONS + POPULAR LOCAL AC SERVICE COMBINATIONS (MAX LOCAL SEO) */}
      <section id="service-areas" className="bg-[#EAF4FF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E] ring-1 ring-sky-200/80">
              Wide Local Coverage
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0A274D] sm:text-3xl lg:text-4xl">
              AC Service Available Across Thiruvananthapuram &amp; Nearby Towns
            </h2>
            <p className="mt-3 text-sm text-slate-700 sm:text-base">
              Looking for an{" "}
              <strong className="font-semibold text-slate-900">
                AC technician near you in Trivandrum
              </strong>
              ? We serve homes and businesses across city localities and extended northern
              towns including{" "}
              <strong className="font-semibold text-slate-900">
                {CONFIRMED_MAIN_AREAS.slice(1).join(", ")}
              </strong>
              .
            </p>
          </div>

          <div className="mt-9 sm:mt-10">
            <LocalityExplorer />
          </div>

          {/* Natural Geo-Service Combination Cards (High-Intent Local SEO Without Spam) */}
          <div className="mt-12 border-t border-sky-200/80 pt-10">
            <h3 className="text-center text-lg font-extrabold text-[#0A274D] sm:text-2xl">
              Popular Local AC Services Across Thiruvananthapuram
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-center text-xs text-slate-600 sm:text-sm">
              Dedicated doorstep AC repair, gas filling, cleaning, and installation tailored
              to key residential and commercial hubs across Trivandrum district.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {LOCAL_SERVICE_HIGHLIGHTS.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-2xl border border-sky-200/80 bg-white/95 p-5 shadow-2xs transition-all hover:border-[#00449E]/40 hover:shadow-md"
                >
                  <div>
                    <h4 className="text-sm font-bold text-[#0A274D] group-hover:text-[#00449E] sm:text-base">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#00449E]">
                    <span>View service details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. GOOGLE REVIEWS & 5,000+ CLIENTS TRUST SECTION */}
      <section className="border-y border-sky-200/80 bg-gradient-to-r from-[#DCEEFF] via-[#E6F3FF] to-[#DCEEFF] py-14 sm:py-16">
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
                    text: "Speak directly by phone or WhatsApp at +91 99475 05260 in English or Malayalam.",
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

      {/* 8. BOTTOM CONTACT, BOOKING FORM & MAP */}
      <section
        id="book-service"
        className="relative overflow-hidden border-t border-sky-300/70 bg-[#DCEEFF] py-14 sm:py-20"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/ac-installation-commercial.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[70%_20%] opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#E4F2FF]/92 via-[#DCEEFF]/86 to-[#CFE7FF]/82" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold text-[#00449E] shadow-2xs">
                5,000+ Clients Served • Book Today
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#0A274D] sm:text-3xl lg:text-4xl">
                Need AC Repair or Servicing in Thiruvananthapuram?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                Don&apos;t let cooling issues, water leakage, or dusty filters disturb
                your comfort. Contact Cool Care for home AC repair, deep cleaning, gas
                filling, installation, or commercial maintenance.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <CallButton
                  label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
                  trackingLabel="home_bottom_call"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                />
                <WhatsAppButton
                  label="WhatsApp Booking"
                  trackingLabel="home_bottom_whatsapp"
                  size="lg"
                  className="w-full sm:w-auto"
                />
              </div>

              {/* Thiruvananthapuram Service-Area Map Embed */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-md shadow-[#123B68]/8">
                <iframe
                  title="Cool Care AC Service Coverage Map – Thiruvananthapuram, Kerala"
                  src="https://www.google.com/maps?q=Thiruvananthapuram,Kerala,India&output=embed"
                  width="100%"
                  height="250"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky-100 bg-[#F7FBFF] px-4 py-2.5 text-xs text-slate-700">
                  <span className="font-medium">
                    Service Area: Thiruvananthapuram &amp; Nearby Towns
                  </span>
                  <Link
                    href="/ac-services-trivandrum"
                    className="font-bold text-[#00449E] hover:underline"
                  >
                    See All Services &amp; Areas &rarr;
                  </Link>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
