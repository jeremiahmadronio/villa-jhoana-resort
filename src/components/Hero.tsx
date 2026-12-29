"use client";

import React from "react";
import Image from "next/image";
import { Navbar } from "./Navbar";
import type { ThemeMode } from "./ThemeProvider";

export type { ThemeMode };

interface HeroProps {
  mode: ThemeMode;
}

const INFO_ITEMS = [
  {
    label: "WHERE WE ARE",
    value: "Carebi Subd., Angono, Rizal",
  },
  {
    label: "ROOMS",
    value: "7 rooms · from ₱1,199/night",
  },
  {
    label: "POOL & DAY TOURS",
    value: "Open daily · ask for today's rate",
  },
  {
    label: "FRONT DESK · 24 HOURS",
    value: "+63 917 453 5311",
    href: "tel:+639174535311",
  },
];

export function Hero({ mode }: HeroProps) {
  const isNight = mode === "night";

  return (
    <div
      id="top"
      className={`relative w-full overflow-x-clip transition-colors duration-700 ${
        isNight ? "bg-[#0a101b] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      {/* Shared Seamless Navbar */}
      <Navbar transparentAtTop />

      {/* Main Hero Section — Matched 2688x1512 Day & Night Full-Sky Photos */}
      <section className="relative flex flex-col overflow-hidden">
        <div
          className={`relative flex h-[500px] w-full flex-col overflow-hidden transition-colors duration-700 sm:h-[620px] md:h-[700px] lg:h-[94svh] lg:min-h-[720px] lg:max-h-[860px] ${
            isNight ? "bg-[#0d1321]" : "bg-[#eef3f8]"
          }`}
        >
          {/* Full-Container Background Images */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {/* Day Image */}
            <div
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isNight ? "opacity-0" : "opacity-100"
              }`}
            >
              <Image
                src="/images/hero-day.jpeg"
                alt="Villa Jhoana Resort daytime view with lagoon pool, red water slide, and palm trees"
                fill
                priority
                sizes="100vw"
                quality={95}
                className="object-cover object-[center_78%] sm:object-[center_64%] lg:object-[center_55%]"
              />
            </div>

            {/* Night Image */}
            <div
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isNight ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src="/images/hero-night.jpeg"
                alt="Villa Jhoana Resort illuminated at night with glowing lagoon pool"
                fill
                priority
                sizes="100vw"
                quality={95}
                className="object-cover object-[center_78%] sm:object-[center_64%] lg:object-[center_55%]"
              />
            </div>

            {/* Day Upper-Sky Lightening Gradient */}
            <div
              className={`absolute inset-x-0 top-0 h-[50%] transition-opacity duration-700 lg:h-[38%] ${
                isNight ? "opacity-0" : "opacity-100"
              }`}
              style={{
                background:
                  "linear-gradient(180deg, #eff4f9 0%, rgba(226,237,248,0.94) 34%, rgba(186,210,236,0.72) 64%, rgba(120,166,212,0.22) 86%, rgba(120,166,212,0) 100%)",
              }}
            />

            {/* Night Upper-Sky Gradient */}
            <div
              className={`absolute inset-x-0 top-0 h-[48%] transition-opacity duration-700 lg:h-[38%] ${
                isNight ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background:
                  "linear-gradient(180deg, rgba(11,17,32,0.9) 0%, rgba(11,17,32,0.58) 52%, rgba(11,17,32,0) 100%)",
              }}
            />
          </div>

          {/* Copy Zone — Raised High in the Upper Sky Above the Villa Roof */}
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-5 pt-[84px] text-center sm:px-8 sm:pt-[92px] lg:pt-[76px]">
            <p
              className={`text-[9.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-700 sm:text-[11px] sm:tracking-[0.18em] ${
                isNight ? "text-[#ecc977]" : "text-[#a1121a]"
              }`}
            >
              Angono, Rizal &nbsp;·&nbsp; An Hour from Manila
            </p>

            {/* Single-Line Headline on Desktop, Balanced 2-Line on Mobile */}
            <div className="relative mt-1.5 grid w-full place-items-center">
              <h1
                aria-hidden={isNight}
                className={`font-serif col-start-1 row-start-1 max-w-[320px] text-[clamp(1.6rem,6.4vw,2.15rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#111e30] transition-all duration-700 ease-out sm:max-w-none sm:text-[clamp(2.25rem,4.4vw,3.85rem)] sm:leading-[1.05] lg:whitespace-nowrap ${
                  isNight
                    ? "pointer-events-none -translate-y-2 opacity-0"
                    : "translate-y-0 opacity-100"
                }`}
              >
                Cool water, warm company,{" "}
                <em className="font-serif font-normal italic text-[#b11920]">
                  just past the city.
                </em>
              </h1>

              <h1
                aria-hidden={!isNight}
                className={`font-serif col-start-1 row-start-1 max-w-[320px] text-[clamp(1.6rem,6.4vw,2.15rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#faf6ef] transition-all duration-700 ease-out sm:max-w-none sm:text-[clamp(2.25rem,4.4vw,3.85rem)] sm:leading-[1.05] lg:whitespace-nowrap ${
                  isNight
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-2 opacity-0"
                }`}
              >
                Stay for the swim,{" "}
                <em className="font-serif font-normal italic text-[#ebd089]">
                  linger for the night.
                </em>
              </h1>
            </div>

            <p
              className={`mt-1.5 max-w-[290px] text-[12.5px] leading-snug transition-colors duration-700 sm:max-w-xl sm:text-[15px] sm:leading-relaxed ${
                isNight ? "text-[#ece6da]/88" : "text-[#16273c]/92"
              }`}
            >
              Seven cozy rooms, a lagoon-blue pool and a hall for every
              celebration.
            </p>
          </div>
        </div>

        {/* Elevated Floating 4-Column Concierge Card (2x2 on Mobile/Tablet, 4-col on Desktop) */}
        <div
          id="info"
          className={`relative z-20 w-full px-4 pb-4 transition-colors duration-700 sm:px-8 sm:pb-6 lg:px-10 ${
            isNight ? "bg-[#090e18]" : "bg-[#faf8f4]"
          }`}
        >
          <div
            className={`mx-auto -mt-6 max-w-[1280px] overflow-hidden rounded-2xl border transition-all duration-700 sm:-mt-9 lg:-mt-11 ${
              isNight
                ? "border-white/[0.1] bg-[#0e1627]/94 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
                : "border-[#122030]/[0.08] bg-white shadow-[0_18px_45px_-16px_rgba(18,32,48,0.14),0_2px_8px_rgba(18,32,48,0.04)]"
            }`}
          >
            <div
              className={`grid grid-cols-2 lg:grid-cols-4 ${
                isNight
                  ? "divide-white/[0.08]"
                  : "divide-[#122030]/[0.08]"
              }`}
            >
              {INFO_ITEMS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`flex flex-col justify-center gap-1 px-4 py-4 sm:gap-1.5 sm:px-6 sm:py-5 lg:px-7 lg:py-6 ${
                    idx % 2 === 1
                      ? isNight
                        ? "border-l border-white/[0.08]"
                        : "border-l border-[#122030]/[0.08]"
                      : ""
                  } ${
                    idx >= 2
                      ? isNight
                        ? "border-t border-white/[0.08] lg:border-t-0 lg:border-l"
                        : "border-t border-[#122030]/[0.08] lg:border-t-0 lg:border-l"
                      : ""
                  }`}
                >
                  <span
                    className={`text-[9.5px] font-semibold uppercase tracking-[0.13em] transition-colors duration-700 sm:text-[10.5px] sm:tracking-[0.14em] ${
                      isNight ? "text-[#ecc977]/80" : "text-[#64707d]"
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className={`text-[13.5px] font-medium leading-snug tabular-nums transition-colors duration-200 sm:text-[14.5px] ${
                        isNight
                          ? "text-[#f8f4ec] hover:text-[#ebd089]"
                          : "text-[#122030] hover:text-[#a1121a]"
                      }`}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p
                      className={`text-[13.5px] font-medium leading-snug transition-colors duration-700 sm:text-[14.5px] ${
                        isNight ? "text-[#f0ebe0]" : "text-[#122030]"
                      }`}
                    >
                      {item.value}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
