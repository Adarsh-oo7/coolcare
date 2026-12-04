import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { AC_BRANDS_SUPPORTED, AC_TYPES_SUPPORTED, SERVICES } from "@/data/seo-data";
import { LOCATION_HUBS, getLocationHubBySlug } from "@/data/locations-data";
import {
  buildFaqSchema,
  buildLocationBreadcrumbSchema,
  buildLocationServiceSchema,
  buildWebPageSchema,
} from "@/lib/schema";
import { CallButton, WhatsAppButton } from "@/components/ActionButtons";
import { BookingForm } from "@/components/BookingForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServiceIcon } from "@/components/ServiceIcon";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATION_HUBS.map((hub) => ({
    locationSlug: hub.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locationSlug: string }>;
}): Promise<Metadata> {
  const { locationSlug } = await params;
  const hub = getLocationHubBySlug(locationSlug);
  if (!hub) return {};

  const canonicalPath = `/${hub.slug}/`;
  return {
    title: hub.seoTitle,
    description: hub.metaDescription,
    keywords: hub.keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: hub.seoTitle,
      description: hub.metaDescription,
      url: `${BUSINESS_CONFIG.siteUrl}${canonicalPath}`,
    },
    twitter: {
      title: hub.seoTitle,
      description: hub.metaDescription,
    },
  };
}

export default async function LocationLandingPage({
  params,
}: {
  params: Promise<{ locationSlug: string }>;
}) {
  const { locationSlug } = await params;
  const hub = getLocationHubBySlug(locationSlug);
  if (!hub) {
    notFound();
  }

  const pageUrl = `${BUSINESS_CONFIG.siteUrl}/${hub.slug}/`;
  const webPageSchema = buildWebPageSchema({
    url: pageUrl,
    name: hub.seoTitle,
    description: hub.metaDescription,
  });
  const breadcrumbSchema = buildLocationBreadcrumbSchema({
    slug: hub.slug,
    shortName: hub.shortName,
  });
  const serviceSchema = buildLocationServiceSchema({
    slug: hub.slug,
    name: hub.name,
    description: hub.heroSummary,
    primaryAreas: hub.primaryAreas,
  });
  const faqSchema = buildFaqSchema(hub.faqs);

  const nearbyHubs = hub.nearbySlugs
    .map((s) => getLocationHubBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. LOCATION HERO WITH PRE-FILLED BOOKING FORM */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/ac-service-trivandrum-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_22%] opacity-25 sm:opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/88 via-white/78 to-white/88 lg:bg-gradient-to-r lg:from-white/94 lg:via-white/75 lg:to-white/35" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-600"
          >
            <Link href="/" prefetch className="font-medium hover:text-[#0A4DA3] hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <Link
              href="/ac-services-trivandrum/"
              prefetch
              className="font-medium hover:text-[#0A4DA3] hover:underline"
            >
              AC Services Trivandrum
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-semibold text-[#0A274D]">
              AC Service in {hub.shortName}
            </span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#0A274D] sm:text-sm">
                <span className="inline-flex items-center gap-1.5 text-[#15803D]">
                  <Clock className="h-4 w-4 shrink-0 text-[#1FA855]" aria-hidden="true" />
                  <span>24/7 Doorstep Technicians</span>
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  |
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#0A4DA3]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{hub.taluk}</span>
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold leading-[1.14] tracking-tight text-[#0A274D] sm:text-4xl lg:text-[2.6rem]">
                {hub.h1}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base lg:text-[17px]">
                {hub.heroSummary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:max-w-[540px] sm:grid-cols-2">
                <WhatsAppButton
                  label={`WhatsApp Book (${hub.shortName})`}
                  message={`Hi Cool Care, I need AC service/repair in ${hub.shortName}. Please share technician availability.`}
                  trackingLabel={`loc_${hub.slug}_hero_whatsapp`}
                  location={hub.shortName}
                  size="lg"
                  className="w-full"
                />
                <CallButton
                  label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
                  trackingLabel={`loc_${hub.slug}_hero_call`}
                  variant="primary"
                  size="lg"
                  className="w-full"
                />
              </div>

              <ul className="mt-7 grid grid-cols-1 gap-2.5 border-t border-slate-200/80 pt-5 text-xs font-medium text-[#0A274D] sm:grid-cols-2 sm:text-sm">
                {hub.localHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1FA855]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <BookingForm compact defaultLocation={hub.shortName} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. UNIQUE LOCAL EXPERTISE & HIGH-DEMAND SERVICES FOR THIS HUB */}
      <section className="bg-[#F4F8FC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                <ShieldCheck className="h-4 w-4 text-[#1FA855]" aria-hidden="true" />
                <span>Local HVAC Expertise</span>
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                {hub.localContextTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {hub.localContextBody}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#0A274D]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5">
                  <Users className="h-3.5 w-3.5 text-[#0A4DA3]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.clientsServed} Clients Served</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5">
                  <Wrench className="h-3.5 w-3.5 text-[#1FA855]" aria-hidden="true" />
                  <span>Warranty-Backed Service</span>
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {hub.topDemandServices.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
                >
                  <div>
                    <h3 className="text-base font-bold text-[#0A274D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <Link
                      href={`/ac-services-trivandrum/#${item.serviceAnchor}`}
                      prefetch
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A4DA3] hover:text-[#0A274D]"
                    >
                      <span>View scope</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <WhatsAppButton
                      label="Book Now"
                      message={`Hi Cool Care, I want to book ${item.title} in ${hub.shortName}.`}
                      trackingLabel={`loc_${hub.slug}_demand_${item.serviceAnchor}`}
                      service={item.title}
                      location={hub.shortName}
                      variant="subtle"
                      size="sm"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ALL 8 AC SERVICES AVAILABLE IN THIS HUB */}
      <section className="border-y border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                Complete AC Catalog in {hub.shortName}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                All AC Repair, Cleaning, Piping &amp; AMC Services in {hub.name}
              </h2>
            </div>
            <Link
              href="/ac-services-trivandrum/"
              prefetch
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A4DA3] hover:text-[#0A274D]"
            >
              <span>Full service checklists</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FBFF] p-5"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0A4DA3] ring-1 ring-slate-200">
                      <ServiceIcon name={service.iconName} className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="text-sm font-bold text-[#0A274D]">
                      {service.shortTitle}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>
                <Link
                  href={`/ac-services-trivandrum/#${service.id}`}
                  prefetch
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0A4DA3] hover:text-[#0A274D]"
                >
                  <span>Service details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          {/* All AC Types + Brands Bar */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F4F8FC] p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#00449E]">
              All AC Types &amp; Brands Serviced in {hub.shortName}
            </p>
            <p className="mt-2 text-sm text-slate-700">
              <strong className="text-[#0A274D]">Systems:</strong>{" "}
              {AC_TYPES_SUPPORTED.map((t) => t.name).join(" • ")}
            </p>
            <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
              <strong className="text-[#0A274D]">Brands:</strong>{" "}
              {AC_BRANDS_SUPPORTED.join(", ")} &amp; all other companies.
            </p>
          </div>
        </div>
      </section>

      {/* 4. EXACT LOCALITIES & JUNCTIONS COVERED + LOCAL MAP */}
      <section className="bg-[#F4F8FC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                Doorstep Coverage Map
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
                Localities &amp; Junctions Served Around {hub.name}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Our mobile AC technicians cover every main hub, residential lane, and
                nearby panchayat across {hub.taluk}:
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {hub.primaryAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-[#0A4DA3]/20 bg-white px-3 py-1.5 text-xs font-bold text-[#0A274D]"
                  >
                    AC Service in {area}
                  </span>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#00449E]">
                  Nearby Wards, Villages &amp; Junctions Also Covered
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {hub.subLocalities.join(" • ")}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                <iframe
                  title={`Cool Care AC Service Area Map – ${hub.name}, Thiruvananthapuram`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(hub.mapQuery)}&output=embed`}
                  width="100%"
                  height="300"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-[#F8FBFF] px-4 py-3 text-xs text-slate-700">
                  <span className="font-semibold text-[#0A274D]">
                    24/7 Coverage: {hub.name}
                  </span>
                  <a
                    href={`tel:${BUSINESS_CONFIG.phoneHref}`}
                    className="font-bold text-[#0A4DA3] hover:underline"
                  >
                    {BUSINESS_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LOCATION-SPECIFIC FAQS */}
      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
              Local FAQs • English &amp; മലയാളം
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0A274D] sm:text-3xl">
              AC Service FAQs for {hub.name}
            </h2>
          </div>

          <div className="mt-8">
            <FaqAccordion items={hub.faqs} />
          </div>
        </div>
      </section>

      {/* 6. NEARBY THIRUVANANTHAPURAM DISTRICT HUBS (INTERNAL SILO LINKING) */}
      <section className="border-t border-slate-200 bg-[#F4F8FC] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                All Locations in Thiruvananthapuram District
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#0A274D] sm:text-2xl">
                Nearby AC Service Areas We Also Cover
              </h2>
            </div>
            <Link
              href="/"
              prefetch
              className="text-sm font-semibold text-[#0A4DA3] hover:underline"
            >
              Back to Cool Care Trivandrum Home &rarr;
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {nearbyHubs.map((near) => (
              <Link
                key={near.slug}
                href={`/${near.slug}/`}
                prefetch
                className="group rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-75 hover:border-[#0A4DA3]"
              >
                <p className="text-sm font-bold text-[#0A274D] group-hover:text-[#0A4DA3]">
                  AC Service in {near.shortName}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {near.primaryAreas.slice(0, 4).join(", ")}
                </p>
              </Link>
            ))}
            <Link
              href="/ac-services-trivandrum/#areas-we-serve"
              prefetch
              className="group flex flex-col justify-center rounded-xl border border-[#0A4DA3]/25 bg-[#EAF4FF] p-4 transition-colors duration-75 hover:bg-[#DCEEFF]"
            >
              <p className="text-sm font-bold text-[#0A274D]">
                Search All 200+ District Places &rarr;
              </p>
              <p className="mt-1 text-xs text-slate-700">
                View all 6 taluks of Thiruvananthapuram
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
