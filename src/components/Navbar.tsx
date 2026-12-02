"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin, Clock, Phone, Instagram } from "lucide-react";
import { BUSINESS_CONFIG, buildCallUrl } from "@/config/business";
import { CallButton, WhatsAppButton } from "@/components/ActionButtons";
import { trackConversion } from "@/lib/analytics";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const normalizedPath = pathname === "/" ? "/" : `${pathname.replace(/\/+$/, "")}/`;
  const isHome = normalizedPath === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/ac-services-trivandrum/", label: "Services" },
    {
      href: isHome
        ? "/ac-services-trivandrum/#ac-troubleshooting"
        : "#ac-troubleshooting",
      label: "Problems",
    },
    {
      href: isHome
        ? "/ac-services-trivandrum/#areas-we-serve"
        : "#areas-we-serve",
      label: "Areas",
    },
    {
      href: isHome ? "#faqs" : "#service-faqs",
      label: "FAQs",
    },
  ];
  const bookHref = isHome ? "#book-service" : "#book-now";

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-100 ${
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
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow Cool Care on Instagram (${BUSINESS_CONFIG.instagramHandle})`}
              className="inline-flex items-center gap-1 font-semibold text-[#0A274D] transition-colors hover:text-[#E1306C]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#E1306C]" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.instagramHandle}</span>
            </a>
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

          {/* Desktop Nav Links — Uniform Button Size */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:grid lg:grid-flow-col lg:auto-cols-fr lg:gap-1.5"
          >
            {navLinks.map((link) => {
              const active =
                (link.href === "/" && normalizedPath === "/") ||
                (link.href === "/ac-services-trivandrum/" &&
                  normalizedPath === "/ac-services-trivandrum/");
              const classes = `inline-flex h-10 items-center justify-center whitespace-nowrap rounded-xl px-3.5 text-sm font-semibold transition-colors duration-75 ${
                active
                  ? "bg-white/20 text-white ring-1 ring-white/30"
                  : "text-sky-50 hover:bg-white/12 hover:text-white"
              }`;

              return link.href.startsWith("#") ? (
                <a key={link.label} href={link.href} className={classes}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} href={link.href} prefetch className={classes}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop / Tablet Action Buttons — Matching Size */}
          <div className="hidden md:grid md:grid-cols-2 md:gap-2">
            <CallButton
              label={BUSINESS_CONFIG.phoneDisplay}
              trackingLabel="header_call"
              variant="light"
              size="sm"
              className="h-10 w-full px-3.5"
            />
            <a
              href={bookHref}
              className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-xl bg-white px-3.5 text-sm font-bold text-[#0A4DA3] shadow-xs transition-colors duration-75 hover:bg-[#EAF4FF]"
            >
              Book Service
            </a>
          </div>

          {/* Mobile Quick Call + Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={buildCallUrl()}
              onClick={() => trackConversion("phone_click", { label: "header_mobile_call" })}
              aria-label={`Call Cool Care at ${BUSINESS_CONFIG.phoneDisplay}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-3 text-xs font-bold text-[#0A4DA3] shadow-xs md:hidden"
            >
              <Phone className="h-3.5 w-3.5 text-[#0A4DA3]" aria-hidden="true" />
              <span>Call</span>
            </a>
            <button
              type="button"
              suppressHydrationWarning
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
                (link.href === "/" && normalizedPath === "/") ||
                (link.href === "/ac-services-trivandrum/" &&
                  normalizedPath === "/ac-services-trivandrum/");
              const classes = `flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-base font-semibold transition-colors duration-75 ${
                active
                  ? "bg-white text-[#00449E] shadow-2xs"
                  : "text-[#123B68] hover:bg-white/70 hover:text-[#00449E]"
              }`;
              return (
                <li key={link.label}>
                  {link.href.startsWith("#") ? (
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={classes}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      prefetch
                      onClick={() => setMenuOpen(false)}
                      className={classes}
                    >
                      {link.label}
                    </Link>
                  )}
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
          <div className="mt-3 flex flex-col items-center gap-1.5 text-center text-xs text-slate-600">
            <p>{BUSINESS_CONFIG.operatingHoursLabel}</p>
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#123B68] hover:text-[#E1306C]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#E1306C]" aria-hidden="true" />
              <span>Follow {BUSINESS_CONFIG.instagramHandle} on Instagram</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
