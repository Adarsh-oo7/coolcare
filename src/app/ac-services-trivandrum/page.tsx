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
} from "@/data/seo-data";
import {
  buildServiceHowToSchema,
  buildServicesBreadcrumbSchema,
  buildServicesItemListSchema,
  buildWebPageSchema,
} from "@/lib/schema";
import { CallButton, WhatsAppButton } from "@/components/ActionButtons";
import { ServiceIcon } from "@/components/ServiceIcon";
import { LocalityExplorer } from "@/components/LocalityExplorer";
import { BookingForm } from "@/components/BookingForm";
import { QuickRepairChecklist } from "@/components/QuickRepairChecklist";

const SERVICES_TITLE =
  "AC Repair, Gas Filling, Piping & AMC Trivandrum | Cool Care";
const SERVICES_DESCRIPTION = `Warranty-backed AC repair, deep cleaning, gas filling, piping, installation & AMC in Trivandrum for all AC brands. Call ${BUSINESS_CONFIG.phoneDisplay}.`;

export const metadata: Metadata = {
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  keywords: [
    "AC service near me",
    "AC repair near me",
    "AC technician near me",
    "AC gas refill near me",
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
    "AC service Thiruvananthapuram district",
    "AC repair Neyyattinkara",
    "AC service Nedumangad",
    "AC repair Kattakada",
    "AC service Balaramapuram",
    "AC repair Kovalam",
    "AC service Parassala",
    "AC not cooling repair",
    "AC water leakage repair",
  ],
  alternates: {
    canonical: "/ac-services-trivandrum/",
    languages: {
      "en-IN": "/ac-services-trivandrum/",
      "x-default": "/ac-services-trivandrum/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_CONFIG.brandName,
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    url: `${BUSINESS_CONFIG.siteUrl}/ac-services-trivandrum/`,
    images: [
      {
        url: "/images/cool-care-og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Cool Care AC Repair, Deep Cleaning, Gas Filling, Copper Piping & AMC in Thiruvananthapuram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    images: ["/images/cool-care-og-banner.jpg"],
  },
};

export default function AcServicesTrivandrumPage() {
  const breadcrumbSchema = buildServicesBreadcrumbSchema();
  const itemListSchema = buildServicesItemListSchema();
  const howToSchema = buildServiceHowToSchema();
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* 1. SERVICES GUIDE HEADER — Authoritative Deep-Navy Banner */}
      <section className="relative overflow-hidden bg-[#0A274D] py-12 text-white sm:py-16">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/ac-deep-cleaning-service.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-[#0A274D]/80" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-sky-200"
          >
            <Link href="/" prefetch className="font-medium hover:text-white hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span className="font-semibold text-white">
              Services, Troubleshooting &amp; Coverage
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold sm:text-sm">
              <span className="inline-flex items-center gap-2 text-white">
                <Image
                  src="/images/coolcare-emblem.png"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0"
                />
                <span>Cool Care</span>
              </span>
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>24/7 Available</span>
              </span>
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              <span className="inline-flex items-center gap-1.5 text-sky-100">
                <Users className="h-4 w-4 text-[#00D8F5]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.clientsServed} Clients Served</span>
              </span>
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              <span className="text-sky-200">Complete Service &amp; Area Directory</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Complete AC Services, Repair &amp; Coverage in{" "}
              <span className="text-[#00D8F5]">Thiruvananthapuram</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-sky-100/90 sm:text-base lg:text-[17px]">
              Detailed scope checklists for AC repair, deep cleaning, R32/R410A/R22 gas
              filling, installation, shifting, concealed copper piping, and AMC plans
              across Split, Window, Cassette, Ductable, Centralised &amp; Tower ACs.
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
        </div>
      </section>

      {/* CLEAN SECTION JUMP NAVIGATION BAR */}
      <nav
        aria-label="Jump to service section"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible">
            <a
              href="#services-list"
              className="shrink-0 rounded-lg border border-slate-200 bg-[#F8FBFF] px-3.5 py-1.5 text-xs font-semibold text-[#0A274D] transition-colors duration-75 hover:border-[#0A4DA3] hover:bg-[#EAF4FF] hover:text-[#0A4DA3] sm:text-sm"
            >
              All 8 Services
            </a>
            <a
              href="#ac-troubleshooting"
              className="shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0A4DA3] transition-colors duration-75 hover:border-[#0A4DA3] hover:bg-[#F4F8FC] sm:text-sm"
            >
              AC Problems Guide
            </a>
            <a
              href="#areas-we-serve"
              className="shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0A4DA3] transition-colors duration-75 hover:border-[#0A4DA3] hover:bg-[#F4F8FC] sm:text-sm"
            >
              100+ Service Areas
            </a>
            <a
              href="#book-now"
              className="shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0A4DA3] transition-colors duration-75 hover:border-[#0A4DA3] hover:bg-[#F4F8FC] sm:text-sm"
            >
              Book Service
            </a>
            <Link
              href="/"
              prefetch
              className="ml-auto shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-[#0A274D] transition-colors duration-75 hover:bg-slate-100 sm:text-sm"
            >
              &larr; Home
            </Link>
          </div>
        </div>
      </nav>

      {/* AC TYPES & BRANDS SUPPORTED + QUICK CHECKLIST */}
      <section className="border-b border-slate-200 bg-[#F4F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                Multi-Brand &amp; All AC Systems
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-[#0A274D] sm:text-2xl">
                Split, Window, Cassette, Ductable, Centralised &amp; Tower AC
              </h2>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {AC_TYPES_SUPPORTED.map((unit) => (
                <div
                  key={unit.name}
                  className="rounded-xl border border-slate-200/80 bg-[#F8FBFF] p-4"
                >
                  <div className="flex items-center gap-2 text-[#0A4DA3]">
                    <Wind className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#0A274D]">{unit.name}</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {unit.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Supported Brands (Independent Multi-Brand Service)
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {AC_BRANDS_SUPPORTED.map((brand) => (
                  <span
                    key={brand}
                    className="rounded-md border border-slate-200 bg-[#F8FBFF] px-3 py-1 text-xs font-semibold text-[#0A274D]"
                  >
                    {brand}
                  </span>
                ))}
                <span className="rounded-md border border-sky-200 bg-[#EAF4FF] px-3 py-1 text-xs font-semibold text-[#0A4DA3]">
                  + All Other Companies
                </span>
              </div>
            </div>
          </div>

          <QuickRepairChecklist inPage className="mt-6" />
        </div>
      </section>

      {/* 2. DETAILED H2 SERVICE SECTIONS */}
      <section id="services-list" className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Visual Column */}
                  <div
                    className={`bg-[#F4F8FC] lg:col-span-5 lg:flex lg:items-center lg:p-5 ${
                      isEven ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-100 lg:rounded-lg lg:border lg:border-slate-200">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className={`object-cover ${service.imageFocalClass ?? "object-center"}`}
                      />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:col-span-7 lg:p-8 ${
                      isEven ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                        <ServiceIcon name={service.iconName} className="h-4 w-4" />
                        <span>Service 0{index + 1}</span>
                      </div>

                      <h2 className="mt-2 text-xl font-bold tracking-tight text-[#0A274D] sm:text-2xl">
                        {service.title}
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {service.summary}
                      </p>

                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {service.includes.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#1FA855]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <WhatsAppButton
                        label={`Book ${service.shortTitle}`}
                        message={service.whatsappPrompt}
                        trackingLabel={`services_page_${service.id}_whatsapp`}
                        service={service.shortTitle}
                        size="md"
                        className="w-full sm:w-auto"
                      />
                      <span className="text-xs font-medium text-slate-500">
                        Upfront quote before repair
                      </span>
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
        className="border-y border-slate-200 bg-[#F4F8FC] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
              <AlertTriangle className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <span>AC Problems &amp; Troubleshooting</span>
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl lg:text-4xl">
              Common Air Conditioner Problems We Diagnose &amp; Repair
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Notice weak cooling, indoor dripping, bad smell, or unusual noise? Find
              your symptom below and send it straight to our Trivandrum technicians.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COMMON_PROBLEMS.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <h3 className="text-sm font-bold text-[#0A274D] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {item.symptom}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs font-medium leading-relaxed text-[#0A4DA3]">
                    {item.action}
                  </p>
                </div>

                <div className="mt-3.5 border-t border-slate-100 pt-3">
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

      {/* 4. SERVICE-AREA COVERAGE MATRIX & LOCALITY EXPLORER */}
      <section id="areas-we-serve" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
              Service-Area Coverage
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl lg:text-4xl">
              AC Service Across All Locations in Thiruvananthapuram District
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              We provide 24/7 doorstep AC repair, servicing, installation, piping, and
              AMC across every city ward, municipality, and panchayat in all 6 taluks of
              Thiruvananthapuram district—from Varkala, Attingal &amp; Kazhakkoottam to
              Nedumangad, Kattakada, Neyyattinkara, Kovalam &amp; Parassala.
            </p>
          </div>

          {/* Mobile Stacked Coverage Cards */}
          <div className="mt-8 space-y-3.5 md:hidden">
            {COVERAGE_TABLE_ROWS.map((row) => (
              <div
                key={row.zone}
                className="rounded-xl border border-slate-200 bg-[#F8FBFF] p-4"
              >
                <p className="text-sm font-bold text-[#0A274D]">{row.zone}</p>
                <p className="mt-2 text-xs font-semibold text-[#0A4DA3]">
                  Key Locations:{" "}
                  <span className="font-normal text-slate-700">{row.primaryHubs}</span>
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-700">
                  Nearby Areas:{" "}
                  <span className="font-normal text-slate-600">
                    {row.extendedLocalities}
                  </span>
                </p>
                <p className="mt-2 rounded-lg border border-slate-200/70 bg-white px-3 py-1.5 text-xs text-slate-700">
                  {row.serviceHighlight}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop / Tablet Structured Coverage Table */}
          <div className="mt-10 hidden overflow-hidden rounded-xl border border-slate-200 md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#0A274D] text-white">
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
                <tbody className="divide-y divide-slate-200 bg-white">
                  {COVERAGE_TABLE_ROWS.map((row, idx) => (
                    <tr
                      key={row.zone}
                      className={idx % 2 === 1 ? "bg-[#F8FBFF]" : "bg-white"}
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
          <div className="mt-14">
            <h3 className="mb-6 text-center text-lg font-bold text-[#0A274D] sm:text-xl">
              Search All Supported Neighbourhoods &amp; Sub-Localities
            </h3>
            <LocalityExplorer />
          </div>
        </div>
      </section>

      {/* 4B. 3-STEP SERVICE WORKFLOW */}
      <section className="border-t border-slate-200 bg-[#F4F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
              Transparent Service Standard
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
              How Our Trivandrum AC Service Visit Works
            </h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SERVICE_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0A274D] text-xs font-bold text-white">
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

      {/* 5. BOOKING FORM & CONTACT SECTION */}
      <section
        id="book-now"
        className="border-t border-slate-200 bg-[#F4F8FC] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                <Image
                  src="/images/coolcare-emblem.png"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className="h-5.5 w-5.5 shrink-0"
                />
                <span>5,000+ Clients Served • 24/7 Booking</span>
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl lg:text-4xl">
                Book Your AC Service with Cool Care
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Whether you need AC repair, gas leak checking &amp; refilling, split AC
                deep cleaning, new installation, shifting, or commercial AC servicing,
                reach out directly to arrange a visit.
              </p>

              <ul className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#0A4DA3]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A274D]">Phone / WhatsApp:</strong>{" "}
                    {BUSINESS_CONFIG.phoneDisplay}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#0A4DA3]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A274D]">Coverage:</strong>{" "}
                    {BUSINESS_CONFIG.serviceAreaLabel}
                  </span>
                </li>
                <li className="flex items-center gap-2.5 text-xs text-slate-600 sm:text-sm">
                  <Clock className="h-4 w-4 shrink-0 text-[#1FA855]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.operatingHoursLabel}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Instagram
                    className="h-4 w-4 shrink-0 text-[#E1306C]"
                    aria-hidden="true"
                  />
                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0A274D] hover:text-[#0A4DA3] hover:underline"
                  >
                    Follow {BUSINESS_CONFIG.instagramHandle} on Instagram
                  </a>
                </li>
              </ul>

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
                  prefetch
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A4DA3] hover:text-[#0A274D]"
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
