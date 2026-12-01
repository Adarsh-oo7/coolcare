"use client";

import { Phone, MessageCircle } from "lucide-react";
import { buildCallUrl, buildWhatsAppUrl } from "@/config/business";
import { trackConversion } from "@/lib/analytics";

export function FloatingCtaBar() {
  return (
    <>
      {/* Sticky Mobile Bottom Conversion Bar */}
      <div
        role="region"
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-sky-300/70 bg-[#EAF4FF]/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(18,59,104,0.12)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={buildCallUrl()}
            onClick={() => trackConversion("phone_click", { label: "sticky_mobile_call" })}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#123B68] px-4 py-3 text-sm font-semibold text-white shadow-sm active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 text-[#FF9B37]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("whatsapp_click", { label: "sticky_mobile_whatsapp" })}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#1FA855] px-4 py-3 text-sm font-semibold text-white shadow-sm active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Book</span>
          </a>
        </div>
      </div>

      {/* Desktop Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackConversion("whatsapp_click", { label: "floating_desktop_whatsapp" })}
        aria-label="Book AC service with Cool Care on WhatsApp"
        className="fixed bottom-6 right-6 z-50 hidden items-center gap-2.5 rounded-full bg-[#1FA855] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/25 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#178B45] md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>WhatsApp Booking</span>
      </a>
    </>
  );
}
