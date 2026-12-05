"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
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
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
      {/* Clean Card Header */}
      <div className="border-b border-slate-200/80 bg-[#F4F8FC] px-5 py-4 sm:px-6">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 text-[#00449E]">
            <ShieldCheck className="h-4 w-4 text-[#1FA855]" aria-hidden="true" />
            <span>Doorstep Service Request</span>
          </span>
          <span className="text-slate-500">No upfront payment</span>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <Image
            src="/images/coolcare-emblem.png"
            alt="Cool Care emblem"
            width={36}
            height={36}
            className="h-9 w-9 shrink-0"
          />
          <div className="min-w-0">
            <p className="font-heading text-lg font-bold tracking-tight text-[#0A274D] sm:text-xl">
              Book Your AC Technician
            </p>
            <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
              Share your locality &amp; issue for fast WhatsApp confirmation.
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className={`space-y-3.5 ${compact ? "p-5 sm:p-6" : "p-5 sm:p-7"}`}
      >
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor={compact ? "hero-name" : "book-name"}
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Your Name <span className="text-rose-600">*</span>
            </label>
            <input
              id={compact ? "hero-name" : "book-name"}
              type="text"
              required
              minLength={2}
              autoComplete="name"
              suppressHydrationWarning
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Arun Nair"
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A4DA3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A4DA3]/15"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor={compact ? "hero-phone" : "book-phone"}
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Mobile Number <span className="text-rose-600">*</span>
            </label>
            <input
              id={compact ? "hero-phone" : "book-phone"}
              type="tel"
              inputMode="tel"
              required
              minLength={8}
              autoComplete="tel"
              suppressHydrationWarning
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 99475 05260"
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A4DA3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A4DA3]/15"
            />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor={compact ? "hero-location" : "book-location"}
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Locality / Area <span className="text-rose-600">*</span>
            </label>
            <input
              id={compact ? "hero-location" : "book-location"}
              type="text"
              required
              suppressHydrationWarning
              list={compact ? "hero-tvm-localities" : "book-tvm-localities"}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Pattom, Kazhakkoottam, Neyyattinkara, Attingal..."
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A4DA3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A4DA3]/15"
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
              <option value="Peyad" />
              <option value="Malayinkeezhu" />
              <option value="Pothencode" />
              <option value="Vizhinjam" />
              <option value="Poovar" />
              <option value="Vithura" />
              <option value="Palode" />
            </datalist>
          </div>

          <div className="min-w-0">
            <label
              htmlFor={compact ? "hero-service" : "book-service"}
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Service Needed
            </label>
            <select
              id={compact ? "hero-service" : "book-service"}
              suppressHydrationWarning
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 focus:border-[#0A4DA3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A4DA3]/15"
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
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            AC Issue or Unit Type <span className="font-normal text-slate-400">(Optional)</span>
          </label>
          <input
            id={compact ? "hero-details" : "book-details"}
            type="text"
            suppressHydrationWarning
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="e.g. Split AC not cooling, water leaking, 1.5 Ton installation"
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A4DA3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A4DA3]/15"
          />
        </div>

        <button
          type="submit"
          suppressHydrationWarning
          className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0A4DA3] px-5 text-sm font-semibold text-white shadow-xs transition-colors duration-75 hover:bg-[#0A274D] sm:text-base"
        >
          <CalendarCheck2 className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
          <span>Request Technician Visit</span>
        </button>

        {submittedUrl && (
          <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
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

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>Prefer calling directly?</span>
          <a
            href={buildCallUrl()}
            onClick={() => trackConversion("phone_click", { label: "form_call_link" })}
            className="inline-flex items-center gap-1.5 font-bold text-[#0A274D] hover:text-[#0A4DA3]"
          >
            <Phone className="h-3.5 w-3.5 text-[#00449E]" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </form>
    </div>
  );
}
