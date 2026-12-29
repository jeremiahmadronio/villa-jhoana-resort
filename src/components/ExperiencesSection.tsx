"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ThemeMode } from "./Hero";

interface ExperiencesSectionProps {
  mode: ThemeMode;
}

const EXPERIENCES = [
  {
    number: "01",
    kicker: "Day Tours & Swimming",
    title: "A day by the pool",
    description:
      "Claim a table on the deck and stay until evening — with complimentary tables, cottages, or tents depending on your group size.",
    rows: [
      { label: "Day swim (8:30 AM – 5:00 PM)", value: "₱500 / 5 pax" },
      { label: "Overnight swim (until 3:00 AM)", value: "₱1,000 / 5 pax" },
      { label: "Group perks", value: "Free cottage (15) · tent (25)" },
    ],
    cta: "Pool & swimming rates",
    href: "/packages#swimming-rates",
  },
  {
    number: "02",
    kicker: "Events & Functions",
    title: "Nights in the hall",
    description:
      "Ideal for birthdays, reunions, weddings, and seminars — book the hall, open-air veranda, private pool, or the entire resort.",
    rows: [
      { label: "Venue packages (8 hours)", value: "From ₱17,000" },
      { label: "Whole resort capacity", value: "100 – 150 guests" },
      { label: "Inclusions", value: "Lights, sound, karaoke & free swim" },
    ],
    cta: "Venue rates & inquiries",
    href: "/packages#venue-rates",
  },
];

export function ExperiencesSection({ mode }: ExperiencesSectionProps) {
  const isNight = mode === "night";

  return (
    <section
      id="packages"
      className={`relative w-full transition-colors duration-700 ${isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
        }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 pb-14 pt-2 sm:px-8 sm:pb-20 sm:pt-4 lg:px-10 lg:pb-28">
        {/* Section Header */}
        <div
          className={`flex flex-col justify-between gap-4 border-t pt-10 transition-colors duration-700 sm:gap-6 sm:pt-14 lg:flex-row lg:items-end ${isNight ? "border-white/[0.09]" : "border-[#122030]/[0.09]"
            }`}
        >
          <div className="max-w-[580px]">
            <p
              className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                }`}
            >
              More Than a Room
            </p>
            <h2
              className={`font-serif mt-2.5 text-[clamp(1.65rem,6vw,2.15rem)] font-normal leading-[1.1] tracking-[-0.02em] transition-colors duration-700 sm:mt-3 sm:text-[clamp(2.15rem,3.6vw,3.35rem)] sm:leading-[1.08] ${isNight ? "text-[#faf6ef]" : "text-[#122030]"
                }`}
            >
              Days by the water, evenings
              <br className="hidden sm:inline" /> worth dressing up for.
            </h2>
          </div>

          <p
            className={`max-w-[290px] text-[14px] leading-[1.65] transition-colors duration-700 lg:text-right ${isNight ? "text-[#d5cfc2]/75" : "text-[#5b6572]"
              }`}
          >
            Two ways to spend the day here, both a short walk from your room.
          </p>
        </div>

        {/* Clean Split Card with Scannable Key-Value Rows */}
        <div
          className={`mt-10 overflow-hidden rounded-[24px] border transition-all duration-700 lg:mt-12 ${isNight
              ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.06)]"
              : "border-[#122030]/[0.09] bg-white shadow-[0_18px_48px_-24px_rgba(18,32,48,0.12),0_2px_6px_rgba(18,32,48,0.03)]"
            }`}
        >
          <div
            className={`grid grid-cols-1 divide-y lg:grid-cols-2 lg:divide-x lg:divide-y-0 ${isNight ? "divide-white/[0.08]" : "divide-[#122030]/[0.08]"
              }`}
          >
            {EXPERIENCES.map((item) => (
              <article
                key={item.number}
                className="flex flex-col p-5 sm:p-8 lg:p-12"
              >
                {/* Clean Kicker */}
                <div className="flex items-center gap-2.5">
                  <span
                    className={`text-[11px] font-semibold tabular-nums tracking-[0.14em] transition-colors duration-700 ${isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                      }`}
                  >
                    {item.number}
                  </span>
                  <span
                    className={`h-3 w-px transition-colors duration-700 ${isNight ? "bg-white/15" : "bg-[#122030]/15"
                      }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-700 ${isNight ? "text-[#d5cfc2]/72" : "text-[#64707d]"
                      }`}
                  >
                    {item.kicker}
                  </span>
                </div>

                {/* Editorial Serif Title */}
                <h3
                  className={`font-serif mt-3 text-[23px] font-normal leading-[1.12] tracking-[-0.015em] transition-colors duration-700 sm:mt-4 sm:text-[clamp(1.9rem,2.6vw,2.4rem)] ${isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                >
                  {item.title}
                </h3>

                {/* Concise 2-Line Description */}
                <p
                  className={`mt-2.5 text-[13.5px] leading-[1.65] transition-colors duration-700 sm:mt-3 sm:text-[15px] sm:leading-[1.68] ${isNight ? "text-[#d5cfc2]/80" : "text-[#525b66]"
                    }`}
                >
                  {item.description}
                </p>

                {/* Crisp Key-Value Rows — Stacked cleanly on mobile, left-right on sm+ */}
                <div
                  className={`mt-5 divide-y border-y transition-colors duration-700 sm:mt-6 ${isNight
                      ? "divide-white/[0.07] border-white/[0.08]"
                      : "divide-[#122030]/[0.07] border-[#122030]/[0.08]"
                    }`}
                >
                  {item.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 sm:py-3.5"
                    >
                      <span
                        className={`text-[12.5px] sm:text-[14px] ${isNight ? "text-[#d5cfc2]/72" : "text-[#5b6572]"
                          }`}
                      >
                        {row.label}
                      </span>
                      <span
                        className={`text-[14.5px] font-semibold tabular-nums sm:text-right sm:text-[14px] ${isNight ? "text-[#faf6ef]" : "text-[#122030]"
                          }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Clean Bottom CTA */}
                <div className="mt-auto pt-5 sm:pt-7">
                  <Link
                    href={item.href}
                    className={`group inline-flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[13.5px] font-semibold tracking-[0.01em] transition-all duration-200 sm:w-auto sm:justify-start sm:rounded-none sm:border-0 sm:p-0 sm:text-[14px] ${isNight
                        ? "border-white/[0.15] text-[#ebd089] hover:border-[#ebd089]/60 hover:text-[#fae6b1]"
                        : "border-[#122030]/[0.15] text-[#122030] hover:border-[#122030] hover:text-[#9e1116]"
                      }`}
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

