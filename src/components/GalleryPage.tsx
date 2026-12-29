"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  X,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

type GalleryCategory = "all" | "general" | "rooms";

interface GallerySlot {
  id: string;
  category: "general" | "rooms";
  daySrc?: string;
  nightSrc?: string;
  alt: string;
  objectPosition?: string;
}

const GALLERY_SLOTS: GallerySlot[] = [
  // General / Around the Resort (4 real Day/Night pairs + 3 clean placeholders)
  {
    id: "gen-1",
    category: "general",
    daySrc: "/images/hero-day.jpeg",
    nightSrc: "/images/hero-night.jpeg",
    alt: "Villa Jhoana Resort facade, lagoon pool, and red water slide",
    objectPosition: "object-[center_60%]",
  },
  {
    id: "gen-2",
    category: "general",
    daySrc: "/images/about-pool-day.jpeg",
    nightSrc: "/images/about-pool-night.jpeg",
    alt: "Main swimming pool and slides at Villa Jhoana Resort",
  },
  {
    id: "gen-3",
    category: "general",
    daySrc: "/images/about-slides-day.jpeg",
    nightSrc: "/images/about-slides-night.jpeg",
    alt: "Kiddie pool and orange water slide overview",
    objectPosition: "object-[center_62%]",
  },
  {
    id: "gen-4",
    category: "general",
    daySrc: "/images/about-villa-day.jpeg",
    nightSrc: "/images/about-villa-night.jpeg",
    alt: "Resort villa facade with rock waterfall grotto",
    objectPosition: "object-[center_45%]",
  },
  {
    id: "gen-5",
    category: "general",
    alt: "Resort grounds photo placeholder",
  },
  // Rooms (3 real room photos + 2 clean placeholders)
  {
    id: "room-1",
    category: "rooms",
    daySrc: "/images/room-family.jpeg",
    alt: "Spacious guest suite with ornate gold-carved bed and arched nook",
  },
  {
    id: "room-2",
    category: "rooms",
    daySrc: "/images/room-presidential.jpeg",
    alt: "Suite featuring royal gold-carved bed, coffee-and-tea station, and woven armchair",
  },
  {
    id: "room-3",
    category: "rooms",
    daySrc: "/images/room-deluxe-b.jpeg",
    alt: "Guest room with two queen beds, vanity mirror, and flat-screen TV",
  },
  {
    id: "room-4",
    category: "rooms",
    alt: "Guest room photo placeholder",
  },
  {
    id: "room-5",
    category: "rooms",
    alt: "Guest room photo placeholder",
  },
  // Additional General Placeholders
  {
    id: "gen-6",
    category: "general",
    alt: "Lobby and staircase photo placeholder",
  },
  {
    id: "gen-7",
    category: "general",
    alt: "Function hall and veranda photo placeholder",
  },
];

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "general", label: "General" },
  { id: "rooms", label: "Rooms" },
];

export function GalleryPage() {
  const { mode } = useTheme();
  const isNight = mode === "night";

  const [category, setCategory] = useState<GalleryCategory>("all");
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const visibleSlots = useMemo(() => {
    if (category === "all") return GALLERY_SLOTS;
    return GALLERY_SLOTS.filter((slot) => slot.category === category);
  }, [category]);

  const realVisibleSlots = useMemo(
    () => visibleSlots.filter((slot) => Boolean(slot.daySrc)),
    [visibleSlots]
  );

  const lightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return realVisibleSlots.findIndex((slot) => slot.id === lightboxId);
  }, [lightboxId, realVisibleSlots]);

  useEffect(() => {
    if (lightboxIndex < 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxId(null);
      if (e.key === "ArrowRight") {
        const next = (lightboxIndex + 1) % realVisibleSlots.length;
        setLightboxId(realVisibleSlots[next].id);
      }
      if (e.key === "ArrowLeft") {
        const prev =
          (lightboxIndex - 1 + realVisibleSlots.length) %
          realVisibleSlots.length;
        setLightboxId(realVisibleSlots[prev].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, realVisibleSlots]);

  const activeLightboxSlot =
    lightboxIndex >= 0 ? realVisibleSlots[lightboxIndex] : null;

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-700 ${
        isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      <Navbar />

      <main className="flex-1 pt-[76px]">
        {/* Editorial Page Header */}
        <section
          className={`border-b transition-colors duration-700 ${
            isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
          }`}
        >
          <div className="mx-auto max-w-[1280px] px-5 pb-12 pt-14 sm:px-8 sm:pb-14 sm:pt-16 lg:px-10 lg:pb-16 lg:pt-20">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[600px]">
                <p
                  className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                    isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                  }`}
                >
                  Gallery
                </p>
                <h1
                  className={`font-serif mt-3 text-[clamp(2.35rem,4.2vw,3.65rem)] font-normal leading-[1.06] tracking-[-0.02em] transition-colors duration-700 ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  The villa, the rooms and the hall.
                </h1>
              </div>

              <p
                className={`max-w-[320px] text-[14px] leading-[1.68] transition-colors duration-700 lg:text-right ${
                  isNight ? "text-[#d5cfc2]/78" : "text-[#525b66]"
                }`}
              >
                Photos of the pool, grounds, and guest rooms. Tap any photo to
                open it full-screen.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Bar + Clean Photo Mosaic (Zero Text Over Photos) */}
        <section className="mx-auto max-w-[1280px] px-5 pb-24 pt-9 sm:px-8 sm:pt-11 lg:px-10 lg:pb-28">
          {/* Category Filter Pills & Live Count */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter gallery by category"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setCategory(tab.id)}
                    className={`cursor-pointer rounded-full px-4.5 py-2 text-[13px] font-medium transition-all duration-200 ${
                      isSelected
                        ? isNight
                          ? "bg-[#ebd089] text-[#0c1626]"
                          : "bg-[#122030] text-[#faf8f4]"
                        : isNight
                          ? "border border-white/[0.12] bg-transparent text-[#d5cfc2]/85 hover:border-[#ebd089]/50 hover:text-[#faf6ef]"
                          : "border border-[#122030]/[0.12] bg-white text-[#2c3b4c] hover:border-[#122030]/35 hover:text-[#122030]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span
              className={`text-[13px] tabular-nums transition-colors duration-700 ${
                isNight ? "text-[#d5cfc2]/65" : "text-[#64707d]"
              }`}
            >
              {visibleSlots.length} photos
            </span>
          </div>

          {/* Editorial Bento Grid — Zero Captions Over Photos */}
          <div className="mt-8 grid auto-rows-[215px] grid-cols-1 gap-4 sm:auto-rows-[230px] sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {visibleSlots.map((slot, idx) => {
              const isFeatureTile = idx === 0 || idx === 5;
              const spanClass = isFeatureTile
                ? "sm:col-span-2 sm:row-span-2"
                : "";

              if (!slot.daySrc) {
                return (
                  <div
                    key={slot.id}
                    aria-label={slot.alt}
                    className={`relative flex items-center justify-center overflow-hidden rounded-[22px] border border-dashed transition-colors duration-700 ${spanClass} ${
                      isNight
                        ? "border-white/[0.12] bg-[#0e1627]/75"
                        : "border-[#122030]/[0.14] bg-[#f1ece3]/80"
                    }`}
                  >
                    <ImageIcon
                      className={`h-7 w-7 stroke-[1.35] transition-colors duration-700 ${
                        isNight ? "text-white/20" : "text-[#122030]/20"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                );
              }

              const hasNightVariant = Boolean(slot.nightSrc);

              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setLightboxId(slot.id)}
                  aria-label={`Open full-screen photo: ${slot.alt}`}
                  className={`group relative cursor-pointer overflow-hidden rounded-[22px] transition-all duration-500 focus:outline-none ${spanClass} ${
                    isNight
                      ? "ring-1 ring-white/[0.1] shadow-[0_20px_50px_-22px_rgba(0,0,0,0.72)]"
                      : "ring-1 ring-[#122030]/[0.07] shadow-[0_18px_44px_-22px_rgba(18,32,48,0.16)]"
                  }`}
                >
                  <Image
                    src={slot.daySrc}
                    alt={slot.alt}
                    fill
                    sizes={
                      isFeatureTile
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    }
                    quality={90}
                    className={`object-cover ${slot.objectPosition ?? "object-center"} transition-all duration-700 ease-out group-hover:scale-[1.035] ${
                      hasNightVariant && isNight ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  {slot.nightSrc && (
                    <Image
                      src={slot.nightSrc}
                      alt={`${slot.alt} at night`}
                      fill
                      sizes={
                        isFeatureTile
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      }
                      quality={90}
                      className={`object-cover ${slot.objectPosition ?? "object-center"} transition-all duration-700 ease-out group-hover:scale-[1.035] ${
                        isNight ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  )}
                  <span
                    className="pointer-events-none absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <Footer mode={mode} />

      {/* Full-Screen Lightbox Viewer */}
      {activeLightboxSlot && activeLightboxSlot.daySrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery full-screen viewer"
          onClick={() => setLightboxId(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060a12]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxId(null)}
            aria-label="Close viewer"
            className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const prev =
                (lightboxIndex - 1 + realVisibleSlots.length) %
                realVisibleSlots.length;
              setLightboxId(realVisibleSlots[prev].id);
            }}
            aria-label="Previous photo"
            className="absolute left-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-[22px] ring-1 ring-white/15 shadow-2xl"
          >
            <Image
              src={
                isNight && activeLightboxSlot.nightSrc
                  ? activeLightboxSlot.nightSrc
                  : activeLightboxSlot.daySrc
              }
              alt={activeLightboxSlot.alt}
              fill
              sizes="(max-width: 1024px) 95vw, 1024px"
              quality={95}
              className="object-cover"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const next = (lightboxIndex + 1) % realVisibleSlots.length;
              setLightboxId(realVisibleSlots[next].id);
            }}
            aria-label="Next photo"
            className="absolute right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
