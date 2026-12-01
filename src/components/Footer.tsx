import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, Mail, Clock, MapPin } from "lucide-react";
import {
  BUSINESS_CONFIG,
  buildCallUrl,
  buildWhatsAppUrl,
} from "@/config/business";
import { CONFIRMED_MAIN_AREAS, SERVICES } from "@/data/seo-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-sky-300/70 bg-gradient-to-b from-[#DCEEFF] to-[#CCE5FF] pb-24 text-slate-700 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link
              href="/"
              aria-label="Cool Care Home"
              className="inline-flex rounded-xl bg-gradient-to-r from-[#00449E] to-[#123B68] px-3.5 py-2 shadow-sm"
            >
              <Image
                src="/images/cool-care-logo.png"
                alt="Cool Care Service & Maintenance"
                width={175}
                height={56}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Cool Care provides reliable residential and commercial AC repair,
              split &amp; window AC servicing, deep cleaning, gas filling,
              installation, and AC shifting across Thiruvananthapuram (Trivandrum)
              and nearby towns.
            </p>
            <p className="mt-3 text-xs font-medium text-[#123B68]/80">
              Doorstep service-area AC technicians across supported localities.
            </p>
          </div>

          {/* Internal Links — Services */}
          <div>
            <h2 className="text-base font-bold text-[#123B68]">AC Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/ac-services-trivandrum#${service.id}`}
                    className="text-slate-600 transition-colors hover:text-[#00449E]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Confirmed Service Locations */}
          <div>
            <h2 className="text-base font-bold text-[#123B68]">
              Main Service Areas
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-slate-600">
              {CONFIRMED_MAIN_AREAS.map((area) => (
                <li key={area} className="flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00449E]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{area}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/ac-services-trivandrum#areas-we-serve"
              className="mt-4 inline-block text-xs font-bold text-[#00449E] underline decoration-[#FF9B37] decoration-2 underline-offset-4 hover:text-[#123B68]"
            >
              View all Thiruvananthapuram localities &rarr;
            </Link>
          </div>

          {/* Contact & Quick Navigation */}
          <div>
            <h2 className="text-base font-bold text-[#123B68]">
              Contact &amp; Booking
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildCallUrl()}
                  className="flex items-start gap-2.5 font-semibold text-[#123B68] hover:text-[#00449E]"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9B37]"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 font-semibold text-[#15803D] hover:underline"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1FA855]"
                    aria-hidden="true"
                  />
                  <span>Book AC Service on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="flex items-start gap-2.5 break-all text-slate-600 hover:text-[#123B68]"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#00449E]"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-600">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00449E]"
                  aria-hidden="true"
                />
                <span>{BUSINESS_CONFIG.serviceAreaLabel}</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-600">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00449E]"
                  aria-hidden="true"
                />
                <span>{BUSINESS_CONFIG.operatingHoursLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & 2-Page Links */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-sky-200/80 pt-6 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>
            &copy; {currentYear} {BUSINESS_CONFIG.legalName}. Serving{" "}
            {BUSINESS_CONFIG.city} ({BUSINESS_CONFIG.alternateCityName}), Kerala.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium text-slate-600">
            <Link href="/" className="hover:text-[#123B68]">
              Home (AC Service Trivandrum)
            </Link>
            <Link href="/ac-services-trivandrum" className="hover:text-[#123B68]">
              AC Services &amp; Areas
            </Link>
            <a
              href={BUSINESS_CONFIG.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#123B68]"
            >
              Google Maps Profile
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
