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
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                filter === tab.key
                  ? "bg-[#123B68] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-[#EAF4FF] hover:text-[#123B68]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      <div className="space-y-3">
        {visibleItems.map((faq, index) => (
          <details
            key={faq.question}
            open={index === 0}
            className="group rounded-2xl border border-sky-200/80 bg-white/95 px-5 py-4 shadow-xs transition-colors open:border-[#00449E]/40 open:bg-white"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-[#123B68]">
              <span>{faq.question}</span>
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF4FF] text-[#123B68] transition-transform group-open:rotate-180">
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="mt-3 pr-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
