"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ThemeMode } from "./Hero";

interface WelcomeSectionProps {
  mode: ThemeMode;
}

interface GalleryItem {
  id: string;
  label: string;
  daySrc: string;
  nightSrc: string;
  alt: string;
  objectPosition: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "pool",
    label: "Lagoon Pool & Slides",
    daySrc: "/images/about-pool-day.jpeg",
    nightSrc: "/images/about-pool-night.jpeg",
    alt: "Villa Jhoana Resort main swimming pool and water slides",
    objectPosition: "object-center",
  },
  {
    id: "slides",
    label: "Kiddie Pool & Orange Slide",
    daySrc: "/images/about-slides-day.jpeg",
    nightSrc: "/images/about-slides-night.jpeg",
    alt: "Aerial view of the kiddie pool, orange water slide, and guests swimming",
    objectPosition: "object-[center_62%]",
  },
  {
    id: "villa",
    label: "Villa Facade & Grotto",
    daySrc: "/images/about-villa-day.jpeg",
    nightSrc: "/images/about-villa-night.jpeg",
    alt: "Villa Jhoana Resort facade with rock grotto waterfall and pool",
    objectPosition: "object-[center_45%]",
  },
];

const ROTATE_MS = 4500;

export function WelcomeSection({ mode }: WelcomeSectionProps) {
  const isNight = mode === "night";
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const leftThumbIndex = (activeIndex + 1) % GALLERY_ITEMS.length;
  const rightThumbIndex = (activeIndex + 2) % GALLERY_ITEMS.length;
  const leftThumb = GALLERY_ITEMS[leftThumbIndex];
  const rightThumb = GALLERY_ITEMS[rightThumbIndex];

  return (
    <section
      id="about"
      className={`relative w-full transition-colors duration-700 ${
        isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-10 lg:px-10 lg:pb-24 lg:pt-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:gap-14">
          {/* Left Editorial Story Column */}
          <div className="flex flex-col items-start">
            <p
              className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
              }`}
            >
              Welcome to Villa Jhoana
            </p>

            <h2
              className={`font-serif mt-2.5 max-w-[540px] text-[clamp(1.65rem,6vw,2.15rem)] font-normal leading-[1.1] tracking-[-0.02em] transition-colors duration-700 sm:mt-3.5 sm:text-[clamp(2.15rem,3.4vw,3.25rem)] sm:leading-[1.08] ${
                isNight ? "text-[#faf6ef]" : "text-[#122030]"
              }`}
            >
              Renovated in 2012. Still the easiest escape in Rizal.
            </h2>

            <div
              className={`mt-4 max-w-[540px] space-y-3.5 text-[13.5px] leading-[1.68] transition-colors duration-700 sm:mt-5 sm:space-y-4 sm:text-[15px] sm:leading-[1.7] ${
                isNight ? "text-[#d5cfc2]/82" : "text-[#525b66]"
              }`}
            >
              <p>
                Villa Jhoana Resort has been hosting families, barkadas and
                business travelers in Angono since the renovation in 2012, with
                a full range of comfortable rooms and a pool that stays busy all
                summer long.
              </p>
              <p>
                Renew, relax and discover Angono. You get the VIP treatment that
                comes naturally here: a quiet street, warm staff and an
                hour&apos;s drive from Manila to the front gate.
              </p>
              <p>
                Seven elegant rooms come with air conditioning, their own
                bathroom with shower, a cable flat-screen TV, coffee-and-tea
                facilities and free Wi-Fi. Indoors, the function hall and
                veranda handle meetings, seminars, birthdays and weddings;
                outdoor functions by the pool are just as welcome.
              </p>
            </div>

            <Link
              href="/location"
              className={`group mt-7 inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.01em] transition-colors duration-200 ${
                isNight
                  ? "text-[#f2d282] hover:text-[#fae6b1]"
                  : "text-[#122030] hover:text-[#9e1116]"
              }`}
            >
              <span>Find us in Angono</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Right 3-Photo Auto-Rotating & Clickable Day / Night Collage */}
          <div
            className="flex flex-col gap-3.5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Top Spotlight Card — All 3 Scenes Mounted for Silky Crossfade */}
            <div
              className={`relative h-[230px] w-full overflow-hidden rounded-[22px] transition-all duration-700 sm:h-[300px] sm:rounded-[24px] lg:h-[325px] ${
                isNight
                  ? "ring-1 ring-white/[0.1] shadow-[0_20px_50px_-18px_rgba(0,0,0,0.72)]"
                  : "ring-1 ring-[#122030]/[0.07] shadow-[0_18px_44px_-20px_rgba(18,32,48,0.18)]"
              }`}
            >
              {GALLERY_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      isActive
                        ? "z-10 scale-100 opacity-100"
                        : "pointer-events-none z-0 scale-[1.03] opacity-0"
                    }`}
                    aria-hidden={!isActive}
                  >
                    <Image
                      src={item.daySrc}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 620px"
                      quality={90}
                      className={`object-cover ${item.objectPosition} transition-opacity duration-700 ${
                        isNight ? "opacity-0" : "opacity-100"
                      }`}
                    />
                    <Image
                      src={item.nightSrc}
                      alt={`${item.alt} at night`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 620px"
                      quality={90}
                      className={`object-cover ${item.objectPosition} transition-opacity duration-700 ${
                        isNight ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Bottom Two Clickable Cards — 2-col Collage even on Mobile */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1.48fr_1fr] sm:gap-3.5">
              {[
                {
                  item: leftThumb,
                  targetIndex: leftThumbIndex,
                  sizes: "(max-width: 640px) 50vw, 360px",
                },
                {
                  item: rightThumb,
                  targetIndex: rightThumbIndex,
                  sizes: "(max-width: 640px) 50vw, 240px",
                },
              ].map(({ item, targetIndex, sizes }) => (
                <button
                  key={`${item.id}-${targetIndex}`}
                  type="button"
                  onClick={() => setActiveIndex(targetIndex)}
                  aria-label={`Spotlight ${item.label}`}
                  className={`group relative h-[125px] w-full cursor-pointer overflow-hidden rounded-[16px] text-left transition-all duration-500 focus:outline-none sm:h-[165px] sm:rounded-[20px] lg:h-[175px] ${
                    isNight
                      ? "ring-1 ring-white/[0.1] hover:ring-[#ebd089]/60"
                      : "ring-1 ring-[#122030]/[0.07] hover:ring-[#122030]/30"
                  }`}
                >
                  <Image
                    src={item.daySrc}
                    alt={item.alt}
                    fill
                    sizes={sizes}
                    quality={88}
                    className={`object-cover ${item.objectPosition} transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                      isNight ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  <Image
                    src={item.nightSrc}
                    alt={`${item.alt} at night`}
                    fill
                    sizes={sizes}
                    quality={88}
                    className={`object-cover ${item.objectPosition} transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                      isNight ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
