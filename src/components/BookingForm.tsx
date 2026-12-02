"use client";

import { useState, FormEvent } from "react";
import { CalendarCheck2, Phone, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  buildCallUrl,
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
} from "@/config/business";
import { CONFIRMED_MAIN_AREAS, SERVICES } from "@/data/seo-data";
import { trackConversion } from "@/lib/analytics";

interface BookingFormProps {
  compact?: boolean;
  defaultService?: string;
}

export function BookingForm({
  compact = false,
  defaultService = "AC Repair",
}: BookingFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState(defaultService);
  const [details, setDetails] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const lines = [
      `Hi ${BUSINESS_CONFIG.brandName}, I want to book an AC service.`,
      `• Name: ${name.trim() || "Customer"}`,
      `• Phone: ${phone.trim() || "Not provided"}`,
      `• Locality: ${location.trim() || "Thiruvananthapuram"}`,
      `• Service: ${service}`,
      details.trim() ? `• AC Issue / Notes: ${details.trim()}` : null,
    ].filter(Boolean);

    const whatsappUrl = buildWhatsAppUrl(lines.join("\n"));

    trackConversion("booking_submit", {
      label: compact ? "hero_booking_form" : "page_booking_form",
      service,
      location: location.trim() || "Thiruvananthapuram",
    });

    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-sky-200/90 bg-white/98 shadow-xl shadow-[#123B68]/10">
      {/* Subtle Light-Blue Top Accent Strip */}
      <div className="border-b border-sky-100 bg-gradient-to-r from-[#EAF4FF] via-[#F4F9FF] to-[#EAF4FF] px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#123B68] shadow-xs ring-1 ring-sky-200/70">
            <ShieldCheck className="h-3.5 w-3.5 text-[#1FA855]" aria-hidden="true" />
            <span>Doorstep Service Request</span>
          </span>
          <span className="text-xs font-medium text-slate-600">
            No upfront payment
          </span>
        </div>
        <p className="mt-2.5 font-heading text-lg font-bold text-[#123B68] sm:text-xl">
          Book Your AC Technician
        </p>
        <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
          Enter your area &amp; AC issue to confirm technician availability.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className={`space-y-3.5 ${compact ? "p-5 sm:p-6" : "p-5 sm:p-7"}`}
      >
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor={compact ? "hero-name" : "book-name"}
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Your Name
            </label>
            <input
              id={compact ? "hero-name" : "book-name"}
              type="text"
              required
              suppressHydrationWarning
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Arun Nair"
              className="min-h-[44px] w-full rounded-xl border border-sky-200 bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#123B68] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123B68]/15"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor={compact ? "hero-phone" : "book-phone"}
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Mobile Number
            </label>
            <input
              id={compact ? "hero-phone" : "book-phone"}
              type="tel"
              required
              suppressHydrationWarning
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 99475 XXXXX"
              className="min-h-[44px] w-full rounded-xl border border-sky-200 bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#123B68] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123B68]/15"
            />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor={compact ? "hero-location" : "book-location"}
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Locality / Area
            </label>
            <input
              id={compact ? "hero-location" : "book-location"}
              type="text"
              required
              suppressHydrationWarning
              list={compact ? "hero-tvm-localities" : "book-tvm-localities"}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Pattom, Kazhakkoottam, Attingal..."
              className="min-h-[44px] w-full rounded-xl border border-sky-200 bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#123B68] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123B68]/15"
            />
            <datalist id={compact ? "hero-tvm-localities" : "book-tvm-localities"}>
              {CONFIRMED_MAIN_AREAS.map((area) => (
                <option key={area} value={area} />
              ))}
              <option value="Technopark" />
              <option value="Medical College" />
              <option value="Ulloor" />
              <option value="Kesavadasapuram" />
              <option value="Peroorkada" />
              <option value="Vattiyoorkavu" />
              <option value="Poojappura" />
              <option value="Thampanoor" />
              <option value="Palayam" />
              <option value="Nemom" />
            </datalist>
          </div>

          <div className="min-w-0">
            <label
              htmlFor={compact ? "hero-service" : "book-service"}
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Service Needed
            </label>
            <select
              id={compact ? "hero-service" : "book-service"}
              suppressHydrationWarning
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-sky-200 bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#123B68] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123B68]/15"
            >
              {SERVICES.map((item) => (
                <option key={item.id} value={item.shortTitle}>
                  {item.shortTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor={compact ? "hero-details" : "book-details"}
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            AC Issue or Unit Type (Optional)
          </label>
          <input
            id={compact ? "hero-details" : "book-details"}
            type="text"
            suppressHydrationWarning
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="e.g. Split AC not cooling, water leaking, 1.5 Ton installation"
            className="min-h-[44px] w-full rounded-xl border border-sky-200 bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#123B68] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123B68]/15"
          />
        </div>

        <button
          type="submit"
          suppressHydrationWarning
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#00449E] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#00449E]/20 transition-colors duration-75 hover:bg-[#0A274D] sm:text-base"
        >
          <CalendarCheck2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Request Technician Visit</span>
        </button>

        {submittedUrl && (
          <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <div>
              WhatsApp booking window prepared. If it didn&apos;t open automatically,{" "}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline"
              >
                click here to open WhatsApp
              </a>
              .
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky-100 pt-3 text-xs text-slate-500">
          <span>Prefer calling directly?</span>
          <a
            href={buildCallUrl()}
            onClick={() => trackConversion("phone_click", { label: "form_call_link" })}
            className="inline-flex items-center gap-1.5 font-bold text-[#123B68] hover:text-[#00449E]"
          >
            <Phone className="h-3.5 w-3.5 text-[#FF9B37]" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </form>
    </div>
  );
}
