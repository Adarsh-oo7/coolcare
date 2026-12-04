import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, Mail, Clock, MapPin, Instagram } from "lucide-react";
import {
  BUSINESS_CONFIG,
  buildCallUrl,
  buildWhatsAppUrl,
} from "@/config/business";
import { SERVICES } from "@/data/seo-data";
import { LOCATION_HUBS } from "@/data/locations-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#123B68] bg-[#0A274D] pb-24 text-sky-100/90 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              prefetch
              aria-label="Cool Care Home"
              className="inline-flex items-center transition-opacity duration-75 hover:opacity-90"
            >
              <Image
                src="/images/cool-care-logo.png"
                alt="Cool Care Service & Maintenance"
                width={175}
                height={56}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-sky-100/80">
              Trusted by {BUSINESS_CONFIG.clientsServed} homes &amp; businesses across
              all locations in Thiruvananthapuram district. 24/7 doorstep AC repair, deep
              cleaning, gas filling, copper piping, installation, shifting &amp; AMC for
              all AC brands.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
              <Clock className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              <span>24/7 Doorstep AC Support</span>
            </div>
          </div>

          {/* Internal Links — Services */}
          <div className="lg:col-span-3">
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              AC Services
            </p>
            <ul className="mt-3.5 space-y-2 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/ac-services-trivandrum/#${service.id}`}
                    prefetch
                    className="text-sky-100/80 transition-colors duration-75 hover:text-[#00D8F5]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Confirmed Service Locations */}
          <div className="lg:col-span-2">
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              District Hubs
            </p>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-sky-100/80 sm:grid-cols-1 sm:text-sm">
              {LOCATION_HUBS.map((hub) => (
                <li key={hub.slug} className="truncate">
                  <Link
                    href={`/${hub.slug}/`}
                    prefetch
                    className="transition-colors duration-75 hover:text-[#00D8F5]"
                  >
                    {hub.shortName}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/ac-services-trivandrum/#areas-we-serve"
              prefetch
              className="mt-3.5 inline-block text-xs font-bold text-[#00D8F5] transition-colors duration-75 hover:text-white"
            >
              All locations in Trivandrum district &rarr;
            </Link>
          </div>

          {/* Contact & Quick Navigation */}
          <div className="lg:col-span-3">
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact 24/7
            </p>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a
                  href={buildCallUrl()}
                  className="inline-flex items-center gap-2.5 font-semibold text-white transition-colors duration-75 hover:text-[#00D8F5]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#00D8F5]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-semibold text-emerald-300 transition-colors duration-75 hover:text-emerald-200"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Booking</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sky-100/90 transition-colors duration-75 hover:text-pink-300"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-pink-400" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="flex items-start gap-2.5 text-xs text-sky-100/80 transition-colors duration-75 hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00D8F5]" aria-hidden="true" />
                  <span className="break-all">{BUSINESS_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-sky-100/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00D8F5]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.serviceAreaLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & 2-Page Links */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-5 text-center text-xs text-sky-200/75 sm:flex-row sm:text-left">
          <div>
            <p>
              &copy; {currentYear} {BUSINESS_CONFIG.legalName}.{" "}
              {BUSINESS_CONFIG.city} ({BUSINESS_CONFIG.alternateCityName}), Kerala.
            </p>
            <p className="mt-1">
              Powered by{" "}
              <a
                href="https://www.digitalproductsolutions.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sky-100 underline decoration-white/30 underline-offset-2 transition-colors duration-75 hover:text-white"
              >
                Digital Product Solutions
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium text-sky-100/85">
            <Link href="/" prefetch className="hover:text-white">
              Home
            </Link>
            <Link href="/ac-services-trivandrum/" prefetch className="hover:text-white">
              Services &amp; Areas
            </Link>
            <Link
              href="/ac-services-trivandrum/#ac-troubleshooting"
              prefetch
              className="hover:text-white"
            >
              Troubleshooting
            </Link>
            <a
              href={BUSINESS_CONFIG.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
