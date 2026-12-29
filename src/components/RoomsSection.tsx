"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import type { ThemeMode } from "./Hero";

interface RoomsSectionProps {
  mode: ThemeMode;
}

const ROOM_GALLERY = [
  {
    src: "/images/room-family.jpeg",
    alt: "Villa Jhoana Resort spacious guest suite with ornate gold-carved bed and arched seating alcove",
  },
  {
    src: "/images/room-presidential.jpeg",
    alt: "Villa Jhoana Resort suite featuring a signature gold-carved bed, coffee-and-tea station, and woven armchair",
  },
  {
    src: "/images/room-deluxe-b.jpeg",
    alt: "Villa Jhoana Resort guest room with two queen beds, vanity mirror, and flat-screen TV",
  },
];

export function RoomsSection({ mode }: RoomsSectionProps) {
  const isNight = mode === "night";
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % ROOM_GALLERY.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ROOM_GALLERY.length) % ROOM_GALLERY.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const cardSurface = isNight
    ? "ring-1 ring-white/[0.1] shadow-[0_22px_54px_-22px_rgba(0,0,0,0.72)]"
    : "ring-1 ring-[#122030]/[0.07] shadow-[0_20px_48px_-24px_rgba(18,32,48,0.18)]";

  return (
    <section
      id="gallery"
      className={`relative w-full transition-colors duration-700 ${
        isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 pb-20 pt-4 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28">
        {/* Section Header */}
        <div
          className={`flex flex-col justify-between gap-6 border-t pt-12 transition-colors duration-700 sm:pt-14 lg:flex-row lg:items-end ${
            isNight ? "border-white/[0.09]" : "border-[#122030]/[0.09]"
          }`}
        >
          <div className="max-w-[540px]">
            <p
              className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
              }`}
            >
              Gallery
            </p>
            <h2
              className={`font-serif mt-3 text-[clamp(2.2rem,3.6vw,3.35rem)] font-normal leading-[1.08] tracking-[-0.02em] transition-colors duration-700 ${
                isNight ? "text-[#faf6ef]" : "text-[#122030]"
              }`}
            >
              A look around
              <br />
              before you drive up.
            </h2>
          </div>

          <Link
            href="/gallery"
            className={`group inline-flex shrink-0 items-center gap-2 text-[14px] font-semibold tracking-[0.01em] transition-colors duration-200 ${
              isNight
                ? "text-[#f2d282] hover:text-[#fae6b1]"
                : "text-[#122030] hover:text-[#9e1116]"
            }`}
          >
            <span>View full gallery</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Asymmetric Editorial Mosaic — 1 Grand Feature Left + 2 Stacked Right */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 lg:mt-12 lg:grid-cols-12">
          {/* Left Grand Feature Photo */}
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label={`Expand photo: ${ROOM_GALLERY[0].alt}`}
            className={`group relative h-[300px] w-full cursor-pointer overflow-hidden rounded-[24px] transition-all duration-500 focus:outline-none sm:h-[420px] lg:col-span-7 lg:h-[500px] lg:rounded-[26px] ${cardSurface}`}
          >
            <Image
              src={ROOM_GALLERY[0].src}
              alt={ROOM_GALLERY[0].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              quality={92}
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
            <span
              className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100"
              aria-hidden="true"
            >
              <Maximize2 className="h-4 w-4" />
            </span>
          </button>

          {/* Right 2-Photo Stack */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-5 lg:grid-cols-1">
            {[1, 2].map((idx) => (
              <button
                key={ROOM_GALLERY[idx].src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Expand photo: ${ROOM_GALLERY[idx].alt}`}
                className={`group relative h-[220px] w-full cursor-pointer overflow-hidden rounded-[22px] transition-all duration-500 focus:outline-none sm:h-[240px] lg:h-[240px] lg:rounded-[24px] ${cardSurface}`}
              >
                <Image
                  src={ROOM_GALLERY[idx].src}
                  alt={ROOM_GALLERY[idx].alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
                  quality={92}
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                <span
                  className="pointer-events-none absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Full-Screen Lightbox Viewer */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Room gallery viewer"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060a12]/90 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery"
            className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + ROOM_GALLERY.length) % ROOM_GALLERY.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-[22px] ring-1 ring-white/15 shadow-2xl"
          >
            <Image
              src={ROOM_GALLERY[lightboxIndex].src}
              alt={ROOM_GALLERY[lightboxIndex].alt}
              fill
              sizes="(max-width: 1024px) 95vw, 900px"
              quality={95}
              className="object-cover"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % ROOM_GALLERY.length);
            }}
            aria-label="Next photo"
            className="absolute right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
