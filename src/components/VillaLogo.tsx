"use client";

import React from "react";

interface VillaLogoProps {
  mode: "day" | "night";
  className?: string;
}

export function VillaLogo({ mode, className = "" }: VillaLogoProps) {
  const isNight = mode === "night";

  return (
    <span
      className={`relative inline-flex select-none items-center leading-none ${className}`}
      aria-label="Villa Jhoana Resort"
    >
      {/* Fixed relative container sized to the base script font so em offsets stay exact */}
      <span className="relative inline-block pb-[0.26em] pr-[0.06em] pt-[0.38em]">
        {/* "villa" right-aligned neatly above "oana", completely clear of the tall J flourish */}
        <span
          className={`font-script absolute right-[0.32em] top-[-0.04em] text-[0.52em] leading-none tracking-[0.01em] transition-colors duration-700 ${
            isNight
              ? "text-[#f4d48a] drop-shadow-[0_1px_8px_rgba(233,196,114,0.28)]"
              : "text-[#a10d12]"
          }`}
        >
          villa
        </span>

        {/* Main sweeping "Jhoana" calligraphic wordmark */}
        <span
          className={`font-script block text-[1.28em] leading-[0.74] tracking-[-0.01em] transition-colors duration-700 ${
            isNight
              ? "text-[#f7dc9b] drop-shadow-[0_2px_14px_rgba(233,196,114,0.28)]"
              : "text-[#9e0b10]"
          }`}
        >
          Jhoana
        </span>

        {/* Classic uppercase serif "RESORT" tucked cleanly underneath "oana" */}
        <span
          className={`font-serif absolute bottom-[-0.02em] right-[0.08em] text-[0.27em] font-semibold uppercase leading-none tracking-[0.22em] transition-colors duration-700 ${
            isNight ? "text-[#ede7da]/82" : "text-[#525b68]"
          }`}
        >
          Resort
        </span>
      </span>
    </span>
  );
}
