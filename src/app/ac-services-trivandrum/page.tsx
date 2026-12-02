import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  AlertTriangle,
  MapPin,
  ArrowLeft,
  Phone,
  Clock,
  Users,
  Wind,
  Instagram,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  AC_BRANDS_SUPPORTED,
  AC_TYPES_SUPPORTED,
  COMMON_PROBLEMS,
  COVERAGE_TABLE_ROWS,
  SERVICE_PROCESS_STEPS,
  SERVICES,
  SERVICES_FAQS,
} from "@/data/seo-data";
import {
  buildFaqSchema,
  buildServicesBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/schema";
import { CallButton, WhatsAppButton } from "@/components/ActionButtons";
import { ServiceIcon } from "@/components/ServiceIcon";
import { LocalityExplorer } from "@/components/LocalityExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingForm } from "@/components/BookingForm";
import { QuickRepairChecklist } from "@/components/QuickRepairChecklist";

const SERVICES_TITLE =
  "AC Repair, Gas Filling, Piping & AMC Trivandrum | Cool Care";
const SERVICES_DESCRIPTION = `Warranty-backed AC repair, deep cleaning, gas filling, piping, installation & AMC in Trivandrum for all AC brands. Call ${BUSINESS_CONFIG.phoneDisplay}.`;

export const metadata: Metadata = {
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  keywords: [
    "AC repair and service in Trivandrum",
    "Inverter AC repair Trivandrum",
    "Split AC service Trivandrum",
    "Window AC repair Trivandrum",
    "Cassette AC service Trivandrum",
    "Ductable AC repair Thiruvananthapuram",
    "Centralised AC maintenance Trivandrum",
    "Tower AC service Trivandrum",
    "AC piping services Trivandrum",
    "AC copper piping Thiruvananthapuram",
    "AC AMC services Trivandrum",
    "AC gas filling Trivandrum",
    "AC deep cleaning Trivandrum",
    "AC installation and uninstallation Trivandrum",
    "AC shifting Trivandrum",
    "All brand AC service Trivandrum",
    "AC not cooling repair",
    "AC water leakage repair",
  ],
  alternates: {
    canonical: "/ac-services-trivandrum/",
  },
  openGraph: {
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    url: `${BUSINESS_CONFIG.siteUrl}/ac-services-trivandrum/`,
  },
  twitter: {
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
  },
};

export default function AcServicesTrivandrumPage() {
  const breadcrumbSchema = buildServicesBreadcrumbSchema();
  const faqSchema = buildFaqSchema(SERVICES_FAQS);
  const webPageSchema = buildWebPageSchema({
    url: `${BUSINESS_CONFIG.siteUrl}/ac-services-trivandrum/`,
    name: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. SERVICES GUIDE HEADER — Distinct Deep-Blue Technical Banner */}
      <section className="relative overflow-hidden border-b border-[#0A4DA3] bg-gradient-to-br from-[#0A274D] via-[#0A4DA3] to-[#125EC0] py-10 text-white sm:py-14">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/ac-installation-commercial.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[75%_18%] opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A274D]/92 via-[#0A4DA3]/82 to-[#0A274D]/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-sky-200"
          >
            <Link href="/" prefetch className="font-medium hover:text-white hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span className="font-semibold text-white">
              Services, Troubleshooting &amp; Areas
            </span>
          </nav>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-200">
                <Clock className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                <span>24/7 Available</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3.5 py-1 text-xs font-bold text-white">
                <Users className="h-3.5 w-3.5 text-[#00D8F5]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.clientsServed} Clients Served</span>
              </span>
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-sky-100">
                Complete Service &amp; Coverage Directory
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Complete AC Services, Repair &amp; Coverage in{" "}
              <span className="text-[#00D8F5]">Thiruvananthapuram</span>
            </h1>
            <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-sky-100 sm:text-base">
              Explore detailed checklists for AC repair, deep cleaning, R32/R410A/R22 gas
              filling, installation, shifting, concealed copper piping, and AMC plans across
              Split, Window, Cassette, Ductable, Centralised &amp; Tower ACs.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:max-w-[540px] sm:grid-cols-2">
              <WhatsAppButton
                label="Book AC Service on WhatsApp"
                trackingLabel="services_hero_whatsapp"
                size="lg"
                className="w-full"
              />
              <CallButton
                label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
                trackingLabel="services_hero_call"
                variant="light"
                size="lg"
                className="w-full"
              />
            </div>
          </div>

          {/* Quick In-Page Service Jump Links */}
          <div
            aria-label="Jump to service section"
            className="no-scrollbar mt-8 flex flex-nowrap gap-2 overflow-x-auto border-t border-white/15 pt-5 sm:flex-wrap sm:overflow-visible"
          >
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="shrink-0 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-75 hover:bg-white hover:text-[#0A4DA3] sm:text-sm"
              >
                {service.shortTitle}
              </a>
            ))}
            <a
              href="#ac-troubleshooting"
              className="shrink-0 rounded-xl border border-[#00D8F5]/40 bg-[#00D8F5]/15 px-3.5 py-2 text-xs font-semibold text-[#00D8F5] transition-colors duration-75 hover:bg-[#00D8F5] hover:text-[#0A274D] sm:text-sm"
            >
              AC Problems Guide
            </a>
            <a
              href="#areas-we-serve"
              className="shrink-0 rounded-xl border border-[#00D8F5]/40 bg-[#00D8F5]/15 px-3.5 py-2 text-xs font-semibold text-[#00D8F5] transition-colors duration-75 hover:bg-[#00D8F5] hover:text-[#0A274D] sm:text-sm"
            >
              Service Areas
            </a>
            <Link
              href="/"
              prefetch
              className="shrink-0 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#0A4DA3] transition-colors duration-75 hover:bg-[#EAF4FF] sm:text-sm"
            >
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* AC TYPES COVERED SEO STRIP (All 6 Confirmed Systems + All Companies) */}
      <section className="border-b border-sky-200/80 bg-[#E2F0FF] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-center">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E] ring-1 ring-sky-200/80">
              Service &amp; Maintenance for All Companies
            </span>
            <h2 className="mt-2.5 text-xl font-extrabold text-[#0A274D] sm:text-2xl">
              Split, Window, Cassette, Ductable, Centralised &amp; Tower AC
            </h2>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {AC_TYPES_SUPPORTED.map((unit) => (
              <div
                key={unit.name}
                className="rounded-2xl border border-sky-200/80 bg-white/95 p-4 shadow-2xs"
              >
                <div className="flex items-center gap-2 text-[#00449E]">
                  <Wind className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-[#0A274D]">{unit.name}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {unit.detail}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-sky-200/80 bg-white/95 p-4 shadow-2xs sm:p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#123B68]">
              Independent AC Service &amp; Repair for All Major Brands
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {AC_BRANDS_SUPPORTED.map((brand) => (
                <span
                  key={brand}
                  className="rounded-lg border border-sky-200/80 bg-[#F4F9FF] px-3 py-1 text-xs font-semibold text-[#0A274D]"
                >
                  {brand}
                </span>
              ))}
              <span className="rounded-lg border border-sky-200/80 bg-[#EAF4FF] px-3 py-1 text-xs font-semibold text-[#00449E]">
                + All Other Companies
              </span>
            </div>
          </div>
          <QuickRepairChecklist inPage className="mt-6" />
        </div>
      </section>

      {/* 2. DETAILED H2 SERVICE SECTIONS (Perfect 4:3 Upper-Focal Photo Framing) */}
      <section className="bg-[#EAF4FF] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-12 sm:px-6 lg:space-y-14 lg:px-8">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="overflow-hidden rounded-3xl border border-sky-200/80 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div
                  className={`grid items-stretch lg:grid-cols-12 ${
                    isEven ? "bg-[#F5FAFF]" : "bg-white"
                  }`}
                >
                  {/* Visual Column — 4:3 aspect on mobile/tablet so nothing is cropped */}
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden bg-[#EAF4FF] lg:col-span-5 lg:aspect-auto lg:min-h-[380px] ${
                      isEven ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-top"
                    />
                  </div>

                  {/* Content Column */}
                  <div
                    className={`flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-7 lg:p-10 ${
                      isEven ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF4FF] px-3 py-1 text-xs font-bold text-[#00449E] ring-1 ring-sky-200/60">
                        <ServiceIcon name={service.iconName} className="h-4 w-4" />
                        <span>Service 0{index + 1}</span>
                      </div>

                      <h2 className="mt-3 text-xl font-extrabold text-[#0A274D] sm:text-2xl lg:text-3xl">
                        {service.title}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                        {service.detailedIntro}
                      </p>

                      <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500">
                        What&apos;s Included
                      </h3>
                      <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {service.includes.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-sm text-slate-700"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#1FA855]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-5 flex items-start gap-2 rounded-xl border border-sky-100 bg-[#EAF4FF]/70 px-4 py-3 text-xs font-medium text-[#123B68] sm:text-sm">
                        <MapPin
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9B37]"
                          aria-hidden="true"
                        />
                        <span>{service.localNote}</span>
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5 border-t border-sky-100 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                      <WhatsAppButton
                        label={`Book ${service.shortTitle} on WhatsApp`}
                        message={service.whatsappPrompt}
                        trackingLabel={`services_page_${service.id}_whatsapp`}
                        service={service.shortTitle}
                        size="md"
                        className="w-full sm:w-auto"
                      />
                      <CallButton
                        label="Call to Enquire"
                        trackingLabel={`services_page_${service.id}_call`}
                        variant="outline"
                        size="md"
                        className="w-full sm:w-auto"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. AC PROBLEMS & TROUBLESHOOTING SECTION */}
      <section
        id="ac-troubleshooting"
        className="bg-cooling-dots border-y border-sky-200/80 bg-[#DCEEFF] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#123B68] shadow-2xs">
              <AlertTriangle className="h-3.5 w-3.5 text-[#FF9B37]" aria-hidden="true" />
              <span>AC Problems &amp; Troubleshooting</span>
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0A274D] sm:text-3xl lg:text-4xl">
              Common Air Conditioner Problems We Diagnose &amp; Repair
            </h2>
            <p className="mt-3 text-sm text-slate-700 sm:text-base">
              Notice weak cooling, indoor dripping, bad smell, or unusual noise? Find your
              symptom below and send it straight to our Trivandrum technicians.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {COMMON_PROBLEMS.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="flex flex-col justify-between rounded-2xl border border-sky-200/70 bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <h3 className="text-base font-bold text-[#0A274D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-slate-800">
                    Symptom:{" "}
                    <span className="font-normal text-slate-600">{item.symptom}</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    <strong className="font-semibold text-[#123B68]">How we help:</strong>{" "}
                    {item.action}
                  </p>
                </div>

                <div className="mt-4 border-t border-sky-100 pt-3">
                  <WhatsAppButton
                    label="Report This Issue"
                    message={item.whatsappPrompt}
                    trackingLabel={`problem_${item.searchIntent.replace(/\s+/g, "_")}`}
                    service={item.title}
                    variant="subtle"
                    size="sm"
                    className="w-full"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICE-AREA COVERAGE MATRIX */}
      <section id="areas-we-serve" className="bg-[#EAF4FF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E] ring-1 ring-sky-200/80">
              Service-Area Coverage
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0A274D] sm:text-3xl lg:text-4xl">
              AC Service Areas in Thiruvananthapuram &amp; Nearby Towns
            </h2>
            <p className="mt-3 text-sm text-slate-700 sm:text-base">
              Review our city zones and extended service towns below. We cover
              Thiruvananthapuram municipal localities alongside Attingal, Venjaramoodu,
              Varkala, and Killimanoor.
            </p>
          </div>

          {/* Mobile Stacked Coverage Cards */}
          <div className="mt-8 space-y-3.5 md:hidden">
            {COVERAGE_TABLE_ROWS.map((row) => (
              <div
                key={row.zone}
                className="rounded-2xl border border-sky-200/80 bg-white p-4 shadow-xs"
              >
                <p className="text-sm font-extrabold text-[#0A274D]">{row.zone}</p>
                <p className="mt-2 text-xs font-semibold text-[#00449E]">
                  Key Locations:{" "}
                  <span className="font-normal text-slate-700">{row.primaryHubs}</span>
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-700">
                  Nearby Areas:{" "}
                  <span className="font-normal text-slate-600">
                    {row.extendedLocalities}
                  </span>
                </p>
                <p className="mt-2 rounded-lg bg-[#F4F9FF] px-3 py-1.5 text-xs text-slate-700 ring-1 ring-sky-100">
                  {row.serviceHighlight}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop / Tablet Structured Coverage Table */}
          <div className="mt-10 hidden overflow-hidden rounded-2xl border border-sky-200/80 shadow-xs md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#123B68] text-white">
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Service Zone
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Key Locations
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Nearby Localities Covered
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Popular Requests
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sky-100 bg-white">
                  {COVERAGE_TABLE_ROWS.map((row, idx) => (
                    <tr
                      key={row.zone}
                      className={idx % 2 === 1 ? "bg-[#F6FAFF]" : "bg-white"}
                    >
                      <th
                        scope="row"
                        className="whitespace-nowrap px-5 py-4 font-bold text-[#0A274D]"
                      >
                        {row.zone}
                      </th>
                      <td className="px-5 py-4 font-medium text-slate-800">
                        {row.primaryHubs}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {row.extendedLocalities}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {row.serviceHighlight}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detailed Ward & Sub-locality Explorer */}
          <div className="mt-12">
            <h3 className="mb-6 text-center text-lg font-bold text-[#0A274D] sm:text-xl">
              Search All Supported Neighbourhoods &amp; Sub-Localities
            </h3>
            <LocalityExplorer />
          </div>
        </div>
      </section>

      {/* 4B. 3-STEP SERVICE WORKFLOW */}
      <section className="border-t border-sky-200/80 bg-[#F4F9FF] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E] ring-1 ring-sky-200/80">
              Transparent Service Standard
            </span>
            <h2 className="mt-3 text-xl font-extrabold text-[#0A274D] sm:text-3xl">
              How Our Trivandrum AC Service Visit Works
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {SERVICE_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-sky-200/80 bg-white p-5 shadow-2xs sm:p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#123B68] text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#0A274D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SERVICE-SPECIFIC FAQS */}
      <section
        id="service-faqs"
        className="border-t border-sky-200/80 bg-[#E3F1FF] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E] shadow-2xs">
              Service FAQs
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0A274D] sm:text-3xl">
              AC Maintenance, Gas Filling &amp; Shifting Questions
            </h2>
          </div>

          <div className="mt-8">
            <FaqAccordion items={SERVICES_FAQS} />
          </div>
        </div>
      </section>

      {/* 6. BOOKING FORM & CONTACT SECTION */}
      <section
        id="book-now"
        className="relative overflow-hidden border-t border-sky-300/70 bg-[#DCEEFF] py-14 sm:py-20"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/ac-service-trivandrum-hero.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[75%_18%] opacity-60 sm:opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#E4F2FF]/82 via-[#DCEEFF]/64 to-[#CFE7FF]/38" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold text-[#00449E] shadow-2xs">
                5,000+ Clients Served • Direct Service Booking
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#0A274D] sm:text-3xl lg:text-4xl">
                Book Your AC Service with Cool Care
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                Whether you need AC repair, gas leak checking &amp; refilling, split AC
                deep cleaning, new installation, shifting, or commercial AC servicing,
                reach out directly to arrange a visit.
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-sky-200/80 bg-white/95 p-5 text-sm text-slate-700 shadow-xs">
                <p className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#FF9B37]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#0A274D]">Phone / WhatsApp:</strong>{" "}
                    {BUSINESS_CONFIG.phoneDisplay}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#00449E]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#0A274D]">Coverage:</strong>{" "}
                    {BUSINESS_CONFIG.serviceAreaLabel}
                  </span>
                </p>
                <p className="flex items-center gap-2.5 text-xs text-slate-600">
                  <Clock
                    className="h-4 w-4 shrink-0 text-[#00449E]"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_CONFIG.operatingHoursLabel}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Instagram
                    className="h-4 w-4 shrink-0 text-[#E1306C]"
                    aria-hidden="true"
                  />
                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#123B68] hover:text-[#E1306C] hover:underline"
                  >
                    Follow {BUSINESS_CONFIG.instagramHandle} on Instagram
                  </a>
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:max-w-[520px] sm:grid-cols-2">
                <CallButton
                  label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
                  trackingLabel="services_bottom_call"
                  variant="primary"
                  size="lg"
                  className="w-full"
                />
                <WhatsAppButton
                  label="Book Through WhatsApp"
                  trackingLabel="services_bottom_whatsapp"
                  size="lg"
                  className="w-full"
                />
              </div>

              <div className="mt-7">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00449E] hover:text-[#123B68]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Cool Care Homepage (AC Service in Trivandrum)</span>
                </Link>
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
