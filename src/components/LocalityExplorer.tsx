"use client";

import { useState } from "react";
import { MapPin, Search, MessageCircle, ChevronDown } from "lucide-react";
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
    if (
      matchedPrimary.length === 0 &&
      matchedSub.length === 0 &&
      !cluster.region.toLowerCase().includes(normalized)
    ) {
      return null;
    }
    return {
      ...cluster,
      primaryLocations:
        matchedPrimary.length > 0 ? matchedPrimary : cluster.primaryLocations,
      subLocalities: matchedSub.length > 0 ? matchedSub : cluster.subLocalities,
      hasDirectMatch: matchedPrimary.length > 0 || matchedSub.length > 0,
    };
  }).filter(Boolean) as Array<
    (typeof LOCALITY_CLUSTERS)[number] & { hasDirectMatch?: boolean }
  >;

  return (
    <div>
      {/* Instant Area Availability Search */}
      <div className="mx-auto mb-8 max-w-xl">
        <label htmlFor="locality-search" className="sr-only">
          Search your Thiruvananthapuram locality or nearby town
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#123B68]/60"
            aria-hidden="true"
          />
          <input
            id="locality-search"
            type="search"
            suppressHydrationWarning
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Check your area (e.g. Pattom, Kazhakkoottam, Attingal, Varkala...)"
            className="min-h-[48px] w-full rounded-xl border border-sky-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-[#123B68] focus:outline-none focus:ring-2 focus:ring-[#123B68]/15"
          />
        </div>
        {normalized && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200 bg-[#EAF4FF] px-4 py-2.5 text-xs text-[#123B68]">
            <span>
              {matchingClusters.length > 0
                ? `Found "${query.trim()}" in our service-area coverage list.`
                : `Don't see "${query.trim()}" listed? Message us to confirm technician availability.`}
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

      {/* 4 Geographical Cluster Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {(matchingClusters.length > 0 ? matchingClusters : LOCALITY_CLUSTERS).map(
          (cluster) => (
            <article
              key={cluster.id}
              className="flex flex-col rounded-2xl border border-sky-100 bg-white p-5 shadow-xs transition-all hover:border-sky-200 hover:shadow-md sm:p-6"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#00449E]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#123B68] sm:text-lg">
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
              <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                {cluster.primaryLocations.map((loc) => {
                  const isHighlighted =
                    normalized && loc.toLowerCase().includes(normalized);
                  return (
                    <span
                      key={loc}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        isHighlighted
                          ? "bg-[#FF9B37] text-[#0A274D]"
                          : "bg-[#F0F7FF] text-[#123B68] ring-1 ring-sky-200/70"
                      }`}
                    >
                      {loc}
                    </span>
                  );
                })}
              </div>

              {/* Nearby Wards & Sub-localities — crawlable semantic HTML */}
              <details
                open={showSubLocalitiesByDefault || Boolean(normalized)}
                className="group mt-4 border-t border-sky-100 pt-3"
              >
                <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between text-xs font-semibold text-[#123B68] hover:text-[#00449E]">
                  <span>
                    Nearby wards &amp; sub-localities ({cluster.subLocalities.length})
                  </span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {cluster.subLocalities.join(" • ")}
                </p>
              </details>
            </article>
          )
        )}
      </div>

      <p className="mt-6 text-center text-sm text-slate-600">
        Technician scheduling for extended towns depends on daily route availability.{" "}
        <a
          href={buildWhatsAppUrl(
            "Hi Cool Care, please confirm AC technician availability in my locality."
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversion("whatsapp_click", { label: "locality_footer_confirm" })
          }
          className="font-semibold text-[#123B68] underline decoration-[#FF9B37] decoration-2 underline-offset-4 hover:text-[#00449E]"
        >
          Contact Cool Care on WhatsApp to confirm availability in your area.
        </a>
      </p>
    </div>
  );
}
