"use client";

import { useState } from "react";
import { MapPin, Search, MessageCircle, ChevronDown, X } from "lucide-react";
import { LOCALITY_CLUSTERS } from "@/data/seo-data";
import { buildWhatsAppUrl } from "@/config/business";
import { trackConversion } from "@/lib/analytics";

interface LocalityExplorerProps {
  showSubLocalitiesByDefault?: boolean;
}

export function LocalityExplorer({
  showSubLocalitiesByDefault = false,
}: LocalityExplorerProps) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const matchingClusters = LOCALITY_CLUSTERS.map((cluster) => {
    if (!normalized) return cluster;
    const matchedPrimary = cluster.primaryLocations.filter((loc) =>
      loc.toLowerCase().includes(normalized)
    );
    const matchedSub = cluster.subLocalities.filter((loc) =>
      loc.toLowerCase().includes(normalized)
    );
    const regionMatches = cluster.region.toLowerCase().includes(normalized);
    if (matchedPrimary.length === 0 && matchedSub.length === 0 && !regionMatches) {
      return null;
    }
    return {
      ...cluster,
      primaryLocations:
        matchedPrimary.length > 0 || regionMatches
          ? matchedPrimary.length > 0
            ? matchedPrimary
            : cluster.primaryLocations
          : [],
      subLocalities:
        matchedSub.length > 0 || regionMatches
          ? matchedSub.length > 0
            ? matchedSub
            : cluster.subLocalities
          : [],
    };
  }).filter(Boolean) as typeof LOCALITY_CLUSTERS;

  const totalMatches = matchingClusters.reduce(
    (sum, c) => sum + c.primaryLocations.length + c.subLocalities.length,
    0
  );

  return (
    <div>
      {/* Instant Area Availability Search */}
      <div className="mx-auto mb-8 max-w-xl">
        <label htmlFor="locality-search" className="sr-only">
          Search any place in Thiruvananthapuram district
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="locality-search"
            type="search"
            suppressHydrationWarning
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any place in Thiruvananthapuram district (Pattom, Neyyattinkara, Kattakada, Attingal, Varkala...)"
            className="h-12 w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-[#0A4DA3] focus:outline-none focus:ring-2 focus:ring-[#0A4DA3]/15"
          />
          {query && (
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setQuery("")}
              aria-label="Clear locality search"
              className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
        {normalized && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F4F8FC] px-4 py-2.5 text-xs text-[#0A274D]">
            <span>
              {matchingClusters.length > 0
                ? `Found ${totalMatches} matching ${totalMatches === 1 ? "area" : "areas"} for "${query.trim()}".`
                : `No exact match for "${query.trim()}" in our list — message us to check availability.`}
            </span>
            <a
              href={buildWhatsAppUrl(
                `Hi Cool Care, is AC service available in ${query.trim()}?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversion("whatsapp_click", {
                  label: "locality_search_check",
                  location: query.trim(),
                })
              }
              className="inline-flex items-center gap-1 font-bold text-[#15803D] hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Confirm on WhatsApp</span>
            </a>
          </div>
        )}
      </div>

      {/* Empty Search State */}
      {normalized && matchingClusters.length === 0 ? (
        <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 text-center shadow-2xs">
          <MapPin className="mx-auto h-7 w-7 text-[#0A4DA3]" aria-hidden="true" />
          <p className="mt-2.5 text-base font-bold text-[#0A274D]">
            Don&apos;t see &ldquo;{query.trim()}&rdquo; listed?
          </p>
          <p className="mt-1 text-sm text-slate-600">
            We regularly serve nearby residential pockets across Thiruvananthapuram district.
            Confirm technician availability directly on WhatsApp or clear your search.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppUrl(
                `Hi Cool Care, is AC service available in ${query.trim()}?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversion("whatsapp_click", {
                  label: "locality_empty_confirm",
                  location: query.trim(),
                })
              }
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1FA855] px-4 text-sm font-semibold text-white transition-colors duration-75 hover:bg-[#178B45]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Check {query.trim()} on WhatsApp</span>
            </a>
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setQuery("")}
              className="inline-flex h-10 items-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Show All Areas
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {matchingClusters.map((cluster) => (
            <article
              key={cluster.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF4FF] text-[#0A4DA3]">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#0A274D] sm:text-lg">
                    {cluster.region}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">
                    {cluster.badge}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {cluster.summary}
              </p>

              {/* Main Locality Chips */}
              {cluster.primaryLocations.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                  {cluster.primaryLocations.map((loc) => {
                    const isHighlighted =
                      normalized && loc.toLowerCase().includes(normalized);
                    return (
                      <span
                        key={loc}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                          isHighlighted
                            ? "bg-[#0A4DA3] text-white"
                            : "border border-slate-200 bg-[#F8FBFF] text-[#0A274D]"
                        }`}
                      >
                        {loc}
                      </span>
                    );
                  })}
                </div>
              )}

              {/* Nearby Wards & Sub-localities — crawlable semantic HTML */}
              {cluster.subLocalities.length > 0 && (
                <details
                  open={showSubLocalitiesByDefault || Boolean(normalized)}
                  className="group mt-4 border-t border-slate-100 pt-3"
                >
                  <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between text-xs font-semibold text-[#0A274D] hover:text-[#0A4DA3]">
                    <span>
                      Nearby wards &amp; sub-localities ({cluster.subLocalities.length})
                    </span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 transition-transform duration-150 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {cluster.subLocalities.join(" • ")}
                  </p>
                </details>
              )}
            </article>
          ))}
        </div>
      )}

      <p className="mt-6 text-center text-sm text-slate-600">
        We cover every city ward, town, and residential junction across all 6 taluks of
        Thiruvananthapuram district.{" "}
        <a
          href={buildWhatsAppUrl(
            "Hi Cool Care, please confirm AC technician availability in my locality in Thiruvananthapuram district."
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversion("whatsapp_click", { label: "locality_footer_confirm" })
          }
          className="font-semibold text-[#0A4DA3] underline decoration-slate-300 underline-offset-4 hover:text-[#0A274D]"
        >
          Confirm availability on WhatsApp.
        </a>
      </p>
    </div>
  );
}
