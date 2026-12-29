"use client";

import React from "react";
import {
  Building2,
  Car,
  CigaretteOff,
  Clock,
  ConciergeBell,
  LockKeyhole,
  PhoneCall,
  Trees,
  Waves,
  Wifi,
  Wind,
  Wine,
} from "lucide-react";
import type { ThemeMode } from "./Hero";

interface ServicesSectionProps {
  mode: ThemeMode;
}

const AMENITIES = [
  { label: "24-hour front desk", icon: Clock },
  { label: "24-hour security", icon: LockKeyhole },
  { label: "Swimming pool", icon: Waves },
  { label: "Conference facilities", icon: Building2 },
  { label: "Free parking", icon: Car },
  { label: "Room service", icon: ConciergeBell },
  { label: "Air conditioning", icon: Wind },
  { label: "Non-smoking rooms", icon: CigaretteOff },
  { label: "Bar & lounge", icon: Wine },
  { label: "Children's play area", icon: Trees },
  { label: "Free Wi-Fi", icon: Wifi },
];

export function ServicesSection({ mode }: ServicesSectionProps) {
  const isNight = mode === "night";

  return (
    <section
      id="services"
      className={`relative w-full transition-colors duration-700 ${isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
        }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 pb-14 sm:px-8 sm:pb-20 lg:px-10 lg:pb-28">
        <div
          className={`rounded-[24px] border transition-all duration-700 ${isNight
            ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.06)]"
            : "border-[#122030]/[0.09] bg-white shadow-[0_18px_48px_-24px_rgba(18,32,48,0.12),0_2px_6px_rgba(18,32,48,0.03)]"
            }`}
        >
          {/* Card Header */}
          <div
            className={`flex flex-col justify-between gap-4 border-b px-7 py-7 sm:px-10 sm:py-8 lg:flex-row lg:items-end lg:px-12 ${isNight ? "border-white/[0.08]" : "border-[#122030]/[0.07]"
              }`}
          >
            <div>
              <p
                className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${isNight ? "text-[#ecc977]" : "text-[#9e1116]"
                  }`}
              >
                Resort Amenities
              </p>
              <h2
                className={`font-serif mt-2 text-[clamp(1.85rem,2.6vw,2.4rem)] font-normal leading-[1.1] tracking-[-0.02em] transition-colors duration-700 ${isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
              >
                Services &amp; facilities
              </h2>
            </div>

            <p
              className={`max-w-[380px] text-[14px] leading-[1.65] transition-colors duration-700 ${isNight ? "text-[#d5cfc2]/80" : "text-[#4e5866]"
                }`}
            >
              Need something that isn&apos;t on the list? Tell the front desk
              and we&apos;ll do our best to accommodate it.
            </p>
          </div>

          {/* Responsive 2x6 Mobile / 3x4 Tablet / 4x3 Desktop Icon Grid */}
          <div className="grid grid-cols-2 gap-1.5 px-4 py-5 sm:gap-2.5 sm:px-8 sm:py-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-3 lg:px-10">
            {AMENITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 transition-colors duration-200 sm:gap-3.5 sm:px-3.5 sm:py-3 ${
                    isNight
                      ? "hover:bg-white/[0.04]"
                      : "hover:bg-[#faf8f4]"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 sm:h-9 sm:w-9 ${
                      isNight
                        ? "border-white/[0.1] bg-white/[0.04] text-[#ebd089] group-hover:border-[#ebd089]/40"
                        : "border-[#122030]/[0.08] bg-[#f7f4ee] text-[#122030] group-hover:border-[#9e1116]/25 group-hover:text-[#9e1116]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 stroke-[1.75] sm:h-4 sm:w-4" />
                  </span>
                  <span
                    className={`text-[13px] font-medium leading-snug tracking-[0.005em] transition-colors duration-700 sm:text-[15px] ${
                      isNight ? "text-[#f2ede3]" : "text-[#162333]"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              );
            })}

            {/* 12th Balancing Tile: Direct Front Desk Request */}
            <a
              href="tel:+639174535311"
              className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 transition-colors duration-200 sm:gap-3.5 sm:px-3.5 sm:py-3 ${
                isNight
                  ? "bg-[#ebd089]/[0.08] hover:bg-[#ebd089]/[0.14]"
                  : "bg-[#f7f4ee] hover:bg-[#efeae0]"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:h-9 sm:w-9 ${
                  isNight
                    ? "bg-[#ebd089] text-[#0c1626]"
                    : "bg-[#122030] text-[#faf8f4] group-hover:bg-[#9e1116]"
                }`}
              >
                <PhoneCall className="h-3.5 w-3.5 stroke-[1.85] sm:h-4 sm:w-4" />
              </span>
              <span className="flex flex-col leading-tight">
                <span
                  className={`text-[13px] font-semibold transition-colors duration-700 sm:text-[14px] ${
                    isNight ? "text-[#f5dfa4]" : "text-[#122030]"
                  }`}
                >
                  Special requests
                </span>
                <span
                  className={`mt-0.5 text-[11px] transition-colors duration-700 sm:text-[12px] ${
                    isNight ? "text-[#d5cfc2]/78" : "text-[#525c69]"
                  }`}
                >
                  Ask front desk
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

