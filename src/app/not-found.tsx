import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { CallButton, WhatsAppButton } from "@/components/ActionButtons";

export const metadata: Metadata = {
  title: "Page Not Found | Cool Care AC Service Trivandrum",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="bg-[#EAF4FF] py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <div className="mb-4 flex justify-center">
          <Image
            src="/images/coolcare-emblem.png"
            alt="Cool Care Service & Maintenance"
            width={60}
            height={60}
            className="h-15 w-15"
          />
        </div>
        <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00449E] ring-1 ring-sky-200">
          404 • Page Not Found
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-[#0A274D] sm:text-4xl">
          Looking for AC Service in Thiruvananthapuram?
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
          The page you tried to open does not exist. Visit our main pages below
          or book AC repair, cleaning, gas filling, piping, or installation
          directly with {BUSINESS_CONFIG.brandName}.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#123B68] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A274D]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/ac-services-trivandrum/"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#00449E] transition-colors hover:bg-[#F4F9FF]"
          >
            <span>Explore All AC Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton label="Book on WhatsApp" size="md" />
          <CallButton
            label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
            variant="outline"
            size="md"
          />
        </div>
      </div>
    </section>
  );
}

