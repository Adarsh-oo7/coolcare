"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, Volume2, CheckCircle2, Instagram, ChevronDown } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { VIDEO_TRANSCRIPT } from "@/data/seo-data";
import { CallButton, WhatsAppButton } from "@/components/ActionButtons";

export function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  function handleStartPlay() {
    setHasStarted(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Fallback: native controls remain accessible
      });
    }
  }

  return (
    <section
      id="watch-video"
      className="border-y border-slate-200/80 bg-[#F4F8FC] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* 9:16 Vertical Reel Player Column */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-[290px] overflow-hidden rounded-2xl border border-slate-200 bg-[#0A274D] shadow-md sm:max-w-[320px]">
                <div className="relative aspect-[9/16] w-full">
                  <video
                    ref={videoRef}
                    src="/videos/cool-care-ac-service-trivandrum.mp4"
                    poster="/images/cool-care-work-video-poster.jpg"
                    controls={hasStarted}
                    playsInline
                    preload="metadata"
                    onPlay={() => setHasStarted(true)}
                    className="h-full w-full object-cover"
                    aria-label="Cool Care AC Service & Maintenance Thiruvananthapuram video"
                  />

                  {/* Crisp Play Overlay Button Before First Tap */}
                  {!hasStarted && (
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={handleStartPlay}
                      aria-label="Play Cool Care AC Service video with sound"
                      className="group absolute inset-0 flex flex-col items-center justify-center bg-[#0A274D]/30 transition-colors duration-75 hover:bg-[#0A274D]/40 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0A4DA3] shadow-lg sm:h-18 sm:w-18">
                        <Play
                          className="ml-1 h-7 w-7 fill-[#0A4DA3]"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#0A274D]/90 px-3.5 py-1.5 text-xs font-semibold text-white">
                        <Volume2 className="h-3.5 w-3.5 text-[#00D8F5]" aria-hidden="true" />
                        <span>Watch AC Service Reel (0:47)</span>
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Video Story & Conversion Column */}
            <div className="min-w-0 lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#00449E]">
                <Image
                  src="/images/coolcare-emblem.png"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className="h-5.5 w-5.5 shrink-0"
                />
                <span>Official Video • മലയാളം വീഡിയോ</span>
              </p>

              <h2 className="mt-2.5 text-2xl font-bold leading-tight tracking-tight text-[#0A274D] sm:text-3xl">
                Right Care for Your AC — Trusted by{" "}
                <span className="text-[#0A4DA3]">{BUSINESS_CONFIG.clientsServed} Clients</span>{" "}
                in Trivandrum
              </h2>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                AC cooling weak, bad odour, water dripping, or rising power bills? Watch
                how <strong className="font-semibold text-[#0A274D]">Cool Care Service &amp; Maintenance</strong>{" "}
                delivers proper diagnosis, deep cleaning, AC copper piping, leak-checked
                gas filling, and reliable AMC care across Thiruvananthapuram and nearby
                towns.
              </p>

              <p className="mt-2.5 text-sm font-medium text-[#123B68]">
                നിങ്ങളുടെ AC-ക്ക് ശരിയായ പരിചരണം — തിരുവനന്തപുരത്തും സമീപ പ്രദേശങ്ങളിലും
                വിശ്വസ്തമായ വീട്ടിൽ എസി സർവീസും റിപ്പയറും.
              </p>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {[
                  "Split, Window, Inverter, Cassette, Ductable & Tower AC",
                  "Warranty-Backed Service for All Companies",
                  "Dust & Allergy-Trigger Deep Coil Cleaning",
                  `Direct Call & WhatsApp Booking (${BUSINESS_CONFIG.phoneDisplay})`,
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-200/80 bg-[#F8FBFF] px-3.5 py-2.5 text-xs font-semibold text-[#0A274D] sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1FA855]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
                <WhatsAppButton
                  label="Book AC Service on WhatsApp"
                  trackingLabel="video_section_whatsapp"
                  size="lg"
                  className="w-full sm:w-auto"
                />
                <CallButton
                  label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
                  trackingLabel="video_section_call"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                />
                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#0A274D] transition-colors duration-75 hover:border-pink-300 hover:bg-pink-50/60 sm:w-auto"
                >
                  <Instagram className="h-4.5 w-4.5 shrink-0 text-[#E1306C]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.instagramHandle}</span>
                </a>
              </div>

              <details className="group mt-5 rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold text-[#0A274D] hover:text-[#0A4DA3] sm:text-sm">
                  <span>Read Video Transcript (മലയാളം &amp; English)</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="mt-3 space-y-2 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <p>{VIDEO_TRANSCRIPT.malayalam}</p>
                  <p className="text-slate-600">{VIDEO_TRANSCRIPT.english}</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
