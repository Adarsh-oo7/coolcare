"use client";

import { useEffect, useState } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { buildCallUrl, buildWhatsAppUrl } from "@/config/business";
import { trackConversion } from "@/lib/analytics";

export function FloatingCtaBar() {
  const [showDesktopFloat, setShowDesktopFloat] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowDesktopFloat(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Sticky Mobile Bottom Conversion Bar */}
      <div
        role="region"
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,23,42,0.08)] md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={buildCallUrl()}
            onClick={() => trackConversion("phone_click", { label: "sticky_mobile_call" })}
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0A274D] px-4 text-sm font-semibold text-white transition-colors duration-75 hover:bg-[#0A4DA3]"
          >
            <Phone className="h-4 w-4 text-[#00D8F5]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("whatsapp_click", { label: "sticky_mobile_whatsapp" })}
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1FA855] px-4 text-sm font-semibold text-white transition-colors duration-75 hover:bg-[#178B45]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Book</span>
          </a>
        </div>
      </div>

      {/* Desktop Floating WhatsApp Button — appears only after scrolling past Hero */}
      {showDesktopFloat && (
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion("whatsapp_click", { label: "floating_desktop_whatsapp" })}
          aria-label="Chat with Cool Care on WhatsApp"
          className="fixed bottom-6 right-6 z-50 hidden items-center gap-2 rounded-full bg-[#1FA855] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition-colors duration-75 hover:bg-[#178B45] md:inline-flex"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>WhatsApp Chat</span>
        </a>
      )}
    </>
  );
}
