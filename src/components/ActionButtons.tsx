"use client";

import { Phone, MessageCircle } from "lucide-react";
import { buildCallUrl, buildWhatsAppUrl, BUSINESS_CONFIG } from "@/config/business";
import { trackConversion } from "@/lib/analytics";

interface CallButtonProps {
  label?: string;
  trackingLabel?: string;
  variant?: "primary" | "orange" | "outline" | "light" | "softBlue";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function CallButton({
  label = "Call Now",
  trackingLabel = "call_cta",
  variant = "primary",
  size = "md",
  className = "",
}: CallButtonProps) {
  const variantClasses = {
    primary:
      "bg-[#123B68] text-white hover:bg-[#0A274D] shadow-sm shadow-[#123B68]/15 border border-[#123B68]",
    orange:
      "bg-[#FF9B37] text-[#0A274D] hover:bg-[#F28922] shadow-sm shadow-amber-500/20 font-semibold border border-[#FF9B37]",
    outline:
      "bg-white text-[#123B68] border border-[#123B68]/30 hover:border-[#123B68] hover:bg-[#EAF4FF] shadow-xs",
    softBlue:
      "bg-[#EAF4FF] text-[#123B68] border border-sky-200 hover:bg-[#D8ECFF] shadow-xs",
    light:
      "bg-white/15 text-white border border-white/25 hover:bg-white/25 backdrop-blur-sm",
  }[variant];

  const sizeClasses = {
    sm: "min-h-[40px] px-3.5 py-2 text-sm gap-1.5",
    md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-base gap-2",
    lg: "min-h-[48px] px-6 py-3 text-sm sm:text-base gap-2.5",
  }[size];

  return (
    <a
      href={buildCallUrl()}
      onClick={() => trackConversion("phone_click", { label: trackingLabel })}
      aria-label={`${label} Cool Care at ${BUSINESS_CONFIG.phoneDisplay}`}
      className={`inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123B68] ${variantClasses} ${sizeClasses} ${className}`}
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </a>
  );
}

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  trackingLabel?: string;
  service?: string;
  location?: string;
  variant?: "green" | "outline" | "subtle";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function WhatsAppButton({
  label = "Book on WhatsApp",
  message,
  trackingLabel = "whatsapp_cta",
  service,
  location,
  variant = "green",
  size = "md",
  className = "",
}: WhatsAppButtonProps) {
  const variantClasses = {
    green:
      "bg-[#1FA855] text-white hover:bg-[#178B45] shadow-sm shadow-emerald-600/20 border border-[#1FA855]",
    outline:
      "bg-white text-[#15803D] border border-[#1FA855]/60 hover:bg-emerald-50 hover:border-[#1FA855] shadow-xs",
    subtle:
      "bg-emerald-50 text-[#15803D] border border-emerald-200 hover:bg-emerald-100",
  }[variant];

  const sizeClasses = {
    sm: "min-h-[40px] px-3.5 py-2 text-sm gap-1.5",
    md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-base gap-2",
    lg: "min-h-[48px] px-6 py-3 text-sm sm:text-base gap-2.5",
  }[size];

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackConversion("whatsapp_click", {
          label: trackingLabel,
          service,
          location,
        })
      }
      className={`inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FA855] ${variantClasses} ${sizeClasses} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </a>
  );
}
