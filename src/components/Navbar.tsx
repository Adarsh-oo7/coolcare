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
      className={`sticky top-0 z-50 bg-white transition-shadow duration-100 ${
        scrolled ? "shadow-md shadow-slate-900/10" : "shadow-xs shadow-slate-900/5"
      }`}
    >
      {/* Crisp Utility Info Bar */}
      <div className="border-b border-slate-200/80 bg-[#F3F7FB] text-xs text-slate-700">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="flex min-w-0 items-center gap-1.5 truncate">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[#00449E]"
              aria-hidden="true"
            />
            <span className="truncate">
              Doorstep AC Service across{" "}
              <strong className="font-semibold text-[#0A274D]">
                Thiruvananthapuram (Trivandrum)
              </strong>{" "}
              &amp; Nearby Towns
            </span>
          </p>
          <div className="hidden shrink-0 items-center gap-5 md:flex">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0A274D]">
              <Clock className="h-3.5 w-3.5 text-[#1FA855]" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.operatingHoursLabel}</span>
            </span>
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow Cool Care on Instagram (${BUSINESS_CONFIG.instagramHandle})`}
              className="inline-flex items-center gap-1 font-semibold text-[#0A274D] transition-colors duration-75 hover:text-[#00449E]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#E1306C]" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Cool Care Brand-Blue Navigation Bar */}
      <div className="border-b border-[#083B82] bg-[#0A4DA3]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Transparent Logo */}
          <Link
            href="/"
            prefetch
            onClick={() => setMenuOpen(false)}
            className="inline-flex shrink-0 items-center py-0.5 transition-opacity duration-75 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            aria-label="Cool Care Service & Maintenance — AC Service in Thiruvananthapuram Home"
          >
            <Image
              src="/images/cool-care-logo.png"
              alt="Cool Care Service & Maintenance Logo"
              width={180}
              height={58}
              priority
              className="h-9 w-auto sm:h-10"
            />
          </Link>

          {/* Desktop Nav Links — Uniform Button Size */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:grid lg:grid-flow-col lg:auto-cols-fr lg:gap-1"
          >
            {navLinks.map((link) => {
              const active =
                (link.href === "/" && normalizedPath === "/") ||
                (link.href === "/ac-services-trivandrum/" &&
                  normalizedPath === "/ac-services-trivandrum/");
              const classes = `inline-flex h-10 items-center justify-center whitespace-nowrap rounded-lg px-3.5 text-sm font-semibold transition-colors duration-75 ${
                active
                  ? "bg-white/18 text-white ring-1 ring-white/30"
                  : "text-sky-100 hover:bg-white/10 hover:text-white"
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
              className="h-10 w-full rounded-lg px-3.5"
            />
            <a
              href={bookHref}
              className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-lg bg-white px-3.5 text-sm font-bold text-[#0A4DA3] shadow-2xs transition-colors duration-75 hover:bg-[#EAF4FF]"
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
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-white px-3 text-xs font-bold text-[#0A4DA3] md:hidden"
            >
              <Phone className="h-3.5 w-3.5 text-[#0A4DA3]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors duration-75 hover:bg-white/20"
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
          className="border-b border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => {
              const active =
                (link.href === "/" && normalizedPath === "/") ||
                (link.href === "/ac-services-trivandrum/" &&
                  normalizedPath === "/ac-services-trivandrum/");
              const classes = `flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors duration-75 ${
                active
                  ? "bg-[#EAF4FF] text-[#00449E]"
                  : "text-[#0A274D] hover:bg-slate-50 hover:text-[#00449E]"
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
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-4 sm:grid-cols-2">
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
              className="inline-flex items-center gap-1.5 font-semibold text-[#0A274D] hover:text-[#00449E]"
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
