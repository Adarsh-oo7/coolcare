"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin, Clock, Phone } from "lucide-react";
import { BUSINESS_CONFIG, buildCallUrl } from "@/config/business";
import { CallButton, WhatsAppButton } from "@/components/ActionButtons";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/ac-services-trivandrum", label: "AC Services & Areas" },
    {
      href: isHome ? "#service-areas" : "/ac-services-trivandrum#areas-we-serve",
      label: "Locations",
    },
    {
      href: isHome ? "#faqs" : "/ac-services-trivandrum#service-faqs",
      label: "FAQs",
    },
    {
      href: isHome ? "#book-service" : "/ac-services-trivandrum#book-now",
      label: "Book Service",
    },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "shadow-lg shadow-[#0A4DA3]/20"
          : "shadow-sm shadow-[#0A4DA3]/15"
      }`}
    >
      {/* Crisp Light-Blue Top Service Strip */}
      <div className="border-b border-sky-300/60 bg-gradient-to-r from-[#D5EAFF] via-[#E4F2FF] to-[#D5EAFF] text-xs text-[#0A274D]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="flex min-w-0 items-center gap-1.5 truncate">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[#00449E]"
              aria-hidden="true"
            />
            <span className="truncate">
              Doorstep AC Repair &amp; Service across{" "}
              <strong className="font-semibold text-[#0A274D]">
                Thiruvananthapuram (Trivandrum)
              </strong>
              , Attingal, Kazhakkoottam, Varkala &amp; Nearby Towns
            </span>
          </p>
          <div className="hidden shrink-0 items-center gap-4 md:flex">
            <span className="inline-flex items-center gap-1 text-slate-700">
              <Clock className="h-3.5 w-3.5 text-[#00449E]" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.operatingHoursLabel}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Seamless Cool Care Brand-Blue Navigation Row (No Logo Box) */}
      <div className="border-b border-sky-300/30 bg-gradient-to-r from-[#0A4DA3] via-[#125EC0] to-[#0A4DA3]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Pure Transparent Logo — No Background Container */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="inline-flex shrink-0 items-center py-0.5 transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7EB16]"
            aria-label="Cool Care Service & Maintenance — AC Service in Thiruvananthapuram Home"
          >
            <Image
              src="/images/cool-care-logo.png"
              alt="Cool Care Service & Maintenance Logo"
              width={180}
              height={58}
              priority
              className="h-10 w-auto sm:h-11"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active =
                (link.href === "/" && pathname === "/") ||
                (link.href === "/ac-services-trivandrum" &&
                  pathname === "/ac-services-trivandrum");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-white/20 text-white ring-1 ring-white/25"
                      : "text-sky-50 hover:bg-white/12 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop / Tablet Action Buttons */}
          <div className="hidden items-center gap-2 sm:flex">
            <CallButton
              label={BUSINESS_CONFIG.phoneDisplay}
              trackingLabel="header_call"
              variant="softBlue"
              size="sm"
            />
            <WhatsAppButton
              label="WhatsApp Book"
              trackingLabel="header_whatsapp"
              size="sm"
            />
          </div>

          {/* Mobile Quick Call + Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={buildCallUrl()}
              aria-label={`Call Cool Care at ${BUSINESS_CONFIG.phoneDisplay}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-3 text-xs font-bold text-[#0A4DA3] shadow-xs sm:hidden"
            >
              <Phone className="h-3.5 w-3.5 text-[#0A4DA3]" aria-hidden="true" />
              <span>Call</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-white/25"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-b border-sky-200 bg-gradient-to-b from-[#EAF4FF] to-[#DCEEFF] px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => {
              const active =
                (link.href === "/" && pathname === "/") ||
                (link.href === "/ac-services-trivandrum" &&
                  pathname === "/ac-services-trivandrum");
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-base font-semibold transition-colors ${
                      active
                        ? "bg-white text-[#00449E] shadow-2xs"
                        : "text-[#123B68] hover:bg-white/70 hover:text-[#00449E]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-sky-200 pt-4 sm:grid-cols-2">
            <CallButton
              label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
              trackingLabel="mobile_menu_call"
              variant="primary"
              size="md"
              className="w-full"
            />
            <WhatsAppButton
              label="Book on WhatsApp"
              trackingLabel="mobile_menu_whatsapp"
              size="md"
              className="w-full"
            />
          </div>
          <p className="mt-3 text-center text-xs text-slate-600">
            {BUSINESS_CONFIG.operatingHoursLabel}
          </p>
        </nav>
      )}
    </header>
  );
}
