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
  src?: string;
  alt: string;
  featured?: boolean;
}

const GALLERY_SLOTS: GallerySlot[] = [
  // ── GENERAL: 1. Iconic Pool & Villa Views ─────────────────────────────────
  {
    id: "gen-01",
    category: "general",
    src: "/images/gallery/gen-01-pool-golden.jpeg",
    alt: "Villa Jhoana Resort lagoon pool, jacuzzi, and orange slide at golden hour",
    featured: true,
  },
  {
    id: "gen-02",
    category: "general",
    src: "/images/gallery/gen-02-pool-grotto.jpeg",
    alt: "Swimming pool with rock waterfall grotto and water slides",
  },
  {
    id: "gen-03",
    category: "general",
    src: "/images/gallery/gen-03-villa-pool-day.jpeg",
    alt: "Daytime view of Villa Jhoana Resort facade, turquoise pool, and slides",
  },
  {
    id: "gen-04",
    category: "general",
    src: "/images/gallery/gen-04-villa-pool-night.jpeg",
    alt: "Illuminated night view of Villa Jhoana Resort and glowing lagoon pool",
  },
  {
    id: "gen-05",
    category: "general",
    src: "/images/gallery/gen-05-villa-facade.jpeg",
    alt: "Villa Jhoana Resort main facade with arched windows and columns",
  },

  // ── GENERAL: 2. Exterior Arrival & Entrance ───────────────────────────────
  {
    id: "gen-06",
    category: "general",
    src: "/images/gallery/gen-06-villa-entrance.jpeg",
    alt: "Front portico and entrance of Villa Jhoana Resort",
  },
  {
    id: "gen-07",
    category: "general",
    src: "/images/gallery/gen-07-resort-gate.jpeg",
    alt: "Street-side view of Villa Jhoana Resort perimeter and main gate",
  },

  // ── GENERAL: 3. Grand Lobby, Staircase, Function Hall & Bar ───────────────
  {
    id: "gen-08",
    category: "general",
    src: "/images/gallery/gen-08-lobby-chandelier.jpeg",
    alt: "Grand crystal chandelier and twin curved staircase in the villa lobby",
    featured: true,
  },
  {
    id: "gen-09",
    category: "general",
    src: "/images/gallery/gen-09-grand-staircase.jpeg",
    alt: "Twin curved wooden staircase leading to the upper level",
  },
  {
    id: "gen-10",
    category: "general",
    src: "/images/gallery/gen-10-function-hall.jpeg",
    alt: "Indoor function hall with chandelier, marble columns, piano, and murals",
  },
  {
    id: "gen-11",
    category: "general",
    src: "/images/gallery/gen-11-upper-lounge.jpeg",
    alt: "Upper-level lounge with curved wooden ceiling beams and seating area",
  },
  {
    id: "gen-12",
    category: "general",
    src: "/images/gallery/gen-12-reception-lounge.jpeg",
    alt: "Villa Jhoana Resort reception lounge with rattan sofa set",
  },
  {
    id: "gen-13",
    category: "general",
    src: "/images/gallery/gen-13-aqua-bar.jpeg",
    alt: "Aqua Bar counter inside Villa Jhoana Resort",
  },

  // ── GENERAL: 4. Dining, Pavilion Tables & Umbrella Cottages (Grouped) ─────
  {
    id: "gen-14",
    category: "general",
    src: "/images/gallery/gen-14-indoor-dining.jpeg",
    alt: "Indoor dining area with rattan tables and chairs by the sunlit glass doors",
  },
  {
    id: "gen-15",
    category: "general",
    src: "/images/gallery/gen-15-pavilion-tables-1.jpeg",
    alt: "Covered outdoor pavilion with banquet tables and chairs",
  },
  {
    id: "gen-16",
    category: "general",
    src: "/images/gallery/gen-16-pavilion-tables-2.jpeg",
    alt: "Shaded poolside pavilion seating overlooking the umbrella cottages",
  },
  {
    id: "gen-17",
    category: "general",
    src: "/images/gallery/gen-17-umbrella-cottages-1.jpeg",
    alt: "Blue umbrella cottages with round tiled tables by the villa",
  },
  {
    id: "gen-18",
    category: "general",
    src: "/images/gallery/gen-18-umbrella-cottages-2.jpeg",
    alt: "Outdoor umbrella tables beside the water slide tower",
  },
  {
    id: "gen-19",
    category: "general",
    src: "/images/gallery/gen-19-umbrella-table.jpeg",
    alt: "Close-up of shaded umbrella cottage table and chairs",
  },

  // ── GENERAL: 5. Poolside Facilities ───────────────────────────────────────
  {
    id: "gen-20",
    category: "general",
    src: "/images/gallery/gen-20-shower-rooms.jpeg",
    alt: "Poolside shower and changing rooms beneath the water slides",
  },

  // ── ROOMS: Grouped by Room Style (Royal Suite → Purple Deluxe B → Berry Deluxe A → Teal Deluxe C) ──
  {
    id: "room-01",
    category: "rooms",
    src: "/images/room-family.jpeg",
    alt: "Spacious guest suite with ornate gold-carved bed and arched nook",
    featured: true,
  },
  {
    id: "room-02",
    category: "rooms",
    src: "/images/room-presidential.jpeg",
    alt: "Presidential Suite with royal gold-carved bed and woven lounge chair",
  },
  {
    id: "room-03",
    category: "rooms",
    src: "/images/rooms/presidential-2.jpeg",
    alt: "Royal suite second angle showing two beds and coffee station",
  },
  {
    id: "room-04",
    category: "rooms",
    src: "/images/rooms/presidential-4.jpeg",
    alt: "Guest suite with gold vanity console, mirror, and flat-screen TV",
  },
  {
    id: "room-05",
    category: "rooms",
    src: "/images/rooms/presidential-bath-1.jpeg",
    alt: "Presidential Suite spa bathroom with raised Jacuzzi tub and glass-block steps",
  },
  {
    id: "room-05b",
    category: "rooms",
    src: "/images/rooms/presidential-bath-2.jpeg",
    alt: "Presidential Suite bathroom with hydro-massage shower and skylight ceiling",
  },
  {
    id: "room-06",
    category: "rooms",
    src: "/images/rooms/deluxe-b-1.jpeg",
    alt: "Deluxe B room with two queen beds and lavender walls",
  },
  {
    id: "room-07",
    category: "rooms",
    src: "/images/rooms/deluxe-b-2.jpeg",
    alt: "Deluxe B twin queen beds with warm bedside lamp",
  },
  {
    id: "room-08",
    category: "rooms",
    src: "/images/rooms/deluxe-b-3.jpeg",
    alt: "Embroidered Villa Jhoana Resort towels in Deluxe B",
  },
  {
    id: "room-09",
    category: "rooms",
    src: "/images/rooms/deluxe-b-4.jpeg",
    alt: "Deluxe B corner view with circular ceiling light",
  },
  {
    id: "room-10",
    category: "rooms",
    src: "/images/rooms/deluxe-a-gold-1.jpeg",
    alt: "Deluxe A two-queen-bed room with golden drapes and coffered ceiling",
  },
  {
    id: "room-10b",
    category: "rooms",
    src: "/images/rooms/deluxe-a-gold-2.jpeg",
    alt: "Deluxe A room interior angle with warm cream walls",
  },
  {
    id: "room-10c",
    category: "rooms",
    src: "/images/rooms/deluxe-a-gold-3.jpeg",
    alt: "Deluxe A queen beds and golden window curtains",
  },
  {
    id: "room-10d",
    category: "rooms",
    src: "/images/rooms/deluxe-a-gold-4.jpeg",
    alt: "Deluxe A wide view of both queen beds and vanity",
  },
  {
    id: "room-11",
    category: "rooms",
    src: "/images/rooms/deluxe-a-1.jpeg",
    alt: "Honeymoon Suite A two-queen-bed room with warm berry walls",
  },
  {
    id: "room-11b",
    category: "rooms",
    src: "/images/rooms/deluxe-a-2.jpeg",
    alt: "Honeymoon Suite A room angle with built-in wardrobe and orchid painting",
  },
  {
    id: "room-12",
    category: "rooms",
    src: "/images/rooms/deluxe-a-3.jpeg",
    alt: "Private bathtub and shower bathroom",
  },
  {
    id: "room-13",
    category: "rooms",
    src: "/images/rooms/deluxe-c-1.jpeg",
    alt: "Deluxe C room with queen bed, leather sofa, and turquoise walls",
  },
  {
    id: "room-14",
    category: "rooms",
    src: "/images/rooms/deluxe-c-3.jpeg",
    alt: "Deluxe C queen bed and tall white wardrobe",
  },
  {
    id: "room-15",
    category: "rooms",
    src: "/images/rooms/deluxe-c-4.jpeg",
    alt: "Deluxe C flat-screen TV, mirror, and lotus artwork",
  },
  {
    id: "room-16",
    category: "rooms",
    src: "/images/rooms/deluxe-c-6.jpeg",
    alt: "Deluxe C coffee-and-tea kettle, mini fridge, and bathroom doorway",
  },
  {
    id: "room-17",
    category: "rooms",
    src: "/images/rooms/deluxe-c-7.jpeg",
    alt: "Deluxe C private tiled shower bathroom",
  },
  {
    id: "room-18",
    category: "rooms",
    src: "/images/rooms/family-1.jpeg",
    alt: "Family Room wide view with coffered ceiling, twin beds, and wardrobe",
  },
  {
    id: "room-19",
    category: "rooms",
    src: "/images/rooms/family-2.jpeg",
    alt: "Family Room beds with warm gray walls and framed artwork",
  },
  {
    id: "room-20",
    category: "rooms",
    src: "/images/rooms/family-4.jpeg",
    alt: "Embroidered Villa Jhoana Resort towels in Family Room",
  },
  {
    id: "room-21",
    category: "rooms",
    src: "/images/rooms/family-5.jpeg",
    alt: "Family Room spacious tiled bathroom with bathtub and shower",
  },
  {
    id: "room-22",
    category: "rooms",
    src: "/images/rooms/honeymoon-b-1.jpeg",
    alt: "Honeymoon Suite B queen bed with warm curtains and lime-green walls",
  },
  {
    id: "room-23",
    category: "rooms",
    src: "/images/rooms/honeymoon-b-3.jpeg",
    alt: "Honeymoon Suite B flat-screen TV, mini fridge, and coffee kettle",
  },
  {
    id: "room-24",
    category: "rooms",
    src: "/images/rooms/honeymoon-b-5.jpeg",
    alt: "Honeymoon Suite B private tiled bathroom with bathtub",
  },
];

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "general", label: "General" },
  { id: "rooms", label: "Rooms" },
];

const MOBILE_ITEMS_PER_PAGE = 10;

export function GalleryPage() {
  const { mode } = useTheme();
  const isNight = mode === "night";

  const [category, setCategory] = useState<GalleryCategory>("all");
  const [page, setPage] = useState(1);
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const visibleSlots = useMemo(() => {
    if (category === "all") return GALLERY_SLOTS;
    return GALLERY_SLOTS.filter((slot) => slot.category === category);
  }, [category]);

  const totalPages = Math.max(
    1,
    Math.ceil(visibleSlots.length / MOBILE_ITEMS_PER_PAGE)
  );
  const safePage = Math.min(page, totalPages);
  const mobilePaginatedSlots = useMemo(() => {
    const start = (safePage - 1) * MOBILE_ITEMS_PER_PAGE;
    return visibleSlots.slice(start, start + MOBILE_ITEMS_PER_PAGE);
  }, [visibleSlots, safePage]);

  const handleCategoryChange = (nextCategory: GalleryCategory) => {
    setCategory(nextCategory);
    setPage(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const realVisibleSlots = useMemo(
    () => visibleSlots.filter((slot) => Boolean(slot.src)),
    [visibleSlots]
  );

  const lightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return realVisibleSlots.findIndex((slot) => slot.id === lightboxId);
  }, [lightboxId, realVisibleSlots]);

  useEffect(() => {
    if (lightboxIndex < 0) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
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
        {/* Compact Editorial Page Header */}
        <section
          className={`border-b transition-colors duration-700 ${
            isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
          }`}
        >
          <div className="mx-auto max-w-[1280px] px-5 pb-6 pt-7 sm:px-8 sm:pb-7 sm:pt-8 lg:px-10">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
              <div>
                <p
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                    isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                  }`}
                >
                  Gallery
                </p>
                <h1
                  className={`font-serif mt-1 text-[clamp(1.65rem,6vw,2.15rem)] font-normal leading-[1.08] tracking-[-0.02em] transition-colors duration-700 sm:mt-1.5 sm:text-[clamp(1.95rem,3vw,2.75rem)] ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  The villa, the rooms and the hall.
                </h1>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Bar + Clean Photo Mosaic (Zero Text Over Photos) */}
        <section className="mx-auto max-w-[1280px] px-5 pb-20 pt-5 sm:px-8 sm:pb-24 sm:pt-7 lg:px-10 lg:pb-28">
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
                    onClick={() => handleCategoryChange(tab.id)}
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

          {/* MOBILE ONLY (<640px): Crisp 2-col Paginated Grid (10 photos per page) + Prev/Next */}
          <div className="mt-5 sm:hidden">
            <div className="grid grid-cols-2 gap-2.5">
              {mobilePaginatedSlots.map((slot) => {
                if (!slot.src) return null;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setLightboxId(slot.id)}
                    aria-label={`Open full-screen photo: ${slot.alt}`}
                    className={`relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[14px] focus:outline-none ${
                      isNight
                        ? "ring-1 ring-white/[0.1]"
                        : "ring-1 ring-[#122030]/[0.07]"
                    }`}
                  >
                    <Image
                      src={slot.src}
                      alt={slot.alt}
                      fill
                      sizes="50vw"
                      quality={85}
                      className="object-cover object-center"
                    />
                  </button>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => handlePageChange(safePage - 1)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-35 ${
                    isNight
                      ? "border-white/[0.16] bg-white/[0.04] text-[#faf6ef]"
                      : "border-[#122030]/[0.16] bg-white text-[#122030]"
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </button>

                <span
                  className={`text-[13px] font-semibold tabular-nums ${
                    isNight ? "text-[#d5cfc2]" : "text-[#475363]"
                  }`}
                >
                  Page {safePage} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-35 ${
                    isNight
                      ? "border-white/[0.16] bg-white/[0.04] text-[#faf6ef]"
                      : "border-[#122030]/[0.16] bg-white text-[#122030]"
                  }`}
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* TABLET & DESKTOP (sm+): Full Editorial Bento Grid — Zero Pagination */}
          <div className="mt-6 hidden auto-flow-dense auto-rows-[225px] grid-cols-2 gap-5 sm:grid lg:grid-cols-4">
            {visibleSlots.map((slot) => {
              const spanClass = slot.featured
                ? "sm:col-span-2 sm:row-span-2"
                : "";

              if (!slot.src) {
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
                    src={slot.src}
                    alt={slot.alt}
                    fill
                    sizes={
                      slot.featured
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 1024px) 50vw, 25vw"
                    }
                    quality={88}
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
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

      {/* Full-Screen Lightbox Viewer (Mobile-friendly Prev/Next bar + Desktop side arrows) */}
      {activeLightboxSlot && activeLightboxSlot.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery full-screen viewer"
          onClick={() => setLightboxId(null)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060a12]/94 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Top Bar: Counter + Close */}
          <div className="absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-6 sm:top-5">
            <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-[12.5px] font-semibold tabular-nums text-white backdrop-blur-md">
              {lightboxIndex + 1} / {realVisibleSlots.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxId(null)}
              aria-label="Close viewer"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Desktop Left Arrow */}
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
            className="absolute left-6 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:flex lg:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Main Photo */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[4/3] w-full max-w-5xl overflow-hidden rounded-[18px] ring-1 ring-white/15 shadow-2xl sm:aspect-[16/10] sm:rounded-[22px]"
          >
            <Image
              src={activeLightboxSlot.src}
              alt={activeLightboxSlot.alt}
              fill
              sizes="(max-width: 1024px) 95vw, 1024px"
              quality={95}
              className="object-cover"
            />
          </div>

          {/* Desktop Right Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const next = (lightboxIndex + 1) % realVisibleSlots.length;
              setLightboxId(realVisibleSlots[next].id);
            }}
            aria-label="Next photo"
            className="absolute right-6 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:flex lg:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Mobile Bottom Prev / Next Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-5 grid w-full max-w-xs grid-cols-2 gap-3 sm:hidden"
          >
            <button
              type="button"
              onClick={() => {
                const prev =
                  (lightboxIndex - 1 + realVisibleSlots.length) %
                  realVisibleSlots.length;
                setLightboxId(realVisibleSlots[prev].id);
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors active:bg-white/20"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const next = (lightboxIndex + 1) % realVisibleSlots.length;
                setLightboxId(realVisibleSlots[next].id);
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors active:bg-white/20"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
