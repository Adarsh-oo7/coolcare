"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/seo-data";

interface FaqAccordionProps {
  items: FaqItem[];
  showLanguageFilter?: boolean;
}

export function FaqAccordion({
  items,
  showLanguageFilter = false,
}: FaqAccordionProps) {
  const [filter, setFilter] = useState<"all" | "en" | "ml">("all");

  const visibleItems =
    filter === "all"
      ? items
      : items.filter((item) => (item.language || "en") === filter);

  return (
    <div>
      {showLanguageFilter && (
        <div
          role="group"
          aria-label="Filter FAQs by language"
          className="mb-6 flex flex-wrap justify-center gap-2"
        >
          {[
            { key: "all", label: "All FAQs (English & മലയാളം)" },
            { key: "en", label: "English" },
            { key: "ml", label: "മലയാളം / Manglish" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              suppressHydrationWarning
              aria-pressed={filter === tab.key}
              onClick={() => setFilter(tab.key as "all" | "en" | "ml")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-75 sm:text-sm ${
                filter === tab.key
                  ? "bg-[#0A274D] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-[#0A274D]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {visibleItems.map((faq, index) => (
          <details
            key={faq.question}
            open={index === 0}
            className="group px-5 py-4 transition-colors open:bg-[#F8FBFF]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-[#0A274D] sm:text-base">
              <span>{faq.question}</span>
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0A274D] transition-transform duration-150 group-open:rotate-180 group-open:bg-[#EAF4FF] group-open:text-[#0A4DA3]">
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="mt-2.5 pr-6 text-sm leading-relaxed text-slate-600">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
