"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ThemeMode } from "./Hero";

interface RoomsSectionProps {
  mode: ThemeMode;
}

const FEATURED_ROOMS = [
  {
    id: "presidential-suite",
    name: "Presidential Suite",
    price: "₱4,899",
    meta: "Up to 4 guests · 2 queen beds",
    description:
      "Our finest suite with a signature royal gold-carved bed, sitting area, coffee station, and spa Jacuzzi bath.",
    image: "/images/room-presidential.jpeg",
    alt: "Presidential Suite at Villa Jhoana Resort",
  },
  {
    id: "family-room",
    name: "Family Room",
    price: "₱4,899",
    meta: "Up to 6 guests · 3 queen beds",
    description:
      "Built for big groups with three queen beds, high coffered ceilings, a private bathtub bathroom, and terrace access.",
    image: "/images/rooms/family-1.jpeg",
    alt: "Family Room at Villa Jhoana Resort",
  },
  {
    id: "deluxe-a",
    name: "Deluxe A",
    price: "₱4,099",
    meta: "Up to 4 guests · 2 queen beds",
    description:
      "Spacious two-queen-bed room with warm golden drapes, coffered ceiling, mini bar, and coffee-and-tea facilities.",
    image: "/images/rooms/deluxe-a-gold-4.jpeg",
    alt: "Deluxe A room at Villa Jhoana Resort",
  },
];

export function RoomsSection({ mode }: RoomsSectionProps) {
  const isNight = mode === "night";

  return (
    <section
      id="rooms"
      className={`relative w-full transition-colors duration-700 ${
        isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-24">
        {/* Section Header */}
        <div
          className={`flex flex-col justify-between gap-6 border-t pt-12 transition-colors duration-700 sm:pt-14 lg:flex-row lg:items-end ${
            isNight ? "border-white/[0.09]" : "border-[#122030]/[0.09]"
          }`}
        >
          <div className="max-w-[600px]">
            <p
              className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
              }`}
            >
              The Rooms
            </p>
            <h2
              className={`font-serif mt-2 text-[clamp(1.65rem,6vw,2.15rem)] font-normal leading-[1.1] tracking-[-0.02em] transition-colors duration-700 sm:mt-2.5 sm:text-[clamp(2.15rem,3.5vw,3.25rem)] sm:leading-[1.08] ${
                isNight ? "text-[#faf6ef]" : "text-[#122030]"
              }`}
            >
              Seven rooms. Pick your pace.
            </h2>
            <p
              className={`mt-2.5 text-[13.5px] leading-[1.65] transition-colors duration-700 sm:mt-3.5 sm:text-[14.5px] sm:leading-[1.7] ${
                isNight ? "text-[#d5cfc2]/78" : "text-[#4e5866]"
              }`}
            >
              From Deluxe C at ₱2,399 to the Presidential Suite at ₱4,899 —
              every room includes air conditioning, a private bath, cable TV,
              and free Wi-Fi.
            </p>
          </div>

          <Link
            href="/rooms"
            className={`group inline-flex shrink-0 items-center gap-2 self-start text-[14px] font-semibold transition-colors duration-200 lg:self-end ${
              isNight
                ? "text-[#ebd089] hover:text-[#fae6b1]"
                : "text-[#122030] hover:text-[#9e1116]"
            }`}
          >
            <span>View all 7 rooms</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3 Featured Room Cards (1 col mobile, 2 col tablet, 3 col desktop) */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-7">
          {FEATURED_ROOMS.map((room) => (
            <Link
              key={room.id}
              href={`/rooms?room=${room.id}`}
              className={`group flex flex-col overflow-hidden rounded-[24px] border transition-all duration-500 ${
                isNight
                  ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-[#ebd089]/40"
                  : "border-[#122030]/[0.08] bg-white shadow-[0_16px_44px_-24px_rgba(18,32,48,0.12),0_2px_6px_rgba(18,32,48,0.03)] hover:border-[#122030]/20 hover:shadow-[0_24px_54px_-24px_rgba(18,32,48,0.18)]"
              }`}
            >
              {/* Clean Room Photo (Zero overlays) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={90}
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className={`font-serif text-[25px] font-normal leading-tight tracking-[-0.015em] transition-colors duration-300 ${
                      isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                  >
                    {room.name}
                  </h3>

                  <div className="shrink-0 text-right">
                    <span
                      className={`block text-[9.5px] font-semibold uppercase tracking-[0.14em] ${
                        isNight ? "text-[#d5cfc2]/60" : "text-[#64707d]"
                      }`}
                    >
                      From
                    </span>
                    <span
                      className={`mt-0.5 block text-[20px] font-semibold leading-none tabular-nums ${
                        isNight ? "text-[#ebd089]" : "text-[#122030]"
                      }`}
                    >
                      {room.price}
                    </span>
                  </div>
                </div>

                <p
                  className={`mt-2 text-[12.5px] font-medium ${
                    isNight ? "text-[#d5cfc2]/68" : "text-[#5a6472]"
                  }`}
                >
                  {room.meta}
                </p>

                <p
                  className={`mt-3 text-[14px] leading-[1.68] ${
                    isNight ? "text-[#d5cfc2]/82" : "text-[#4e5866]"
                  }`}
                >
                  {room.description}
                </p>

                <span
                  className={`mt-auto inline-flex items-center gap-1.5 pt-5 text-[13.5px] font-semibold transition-colors duration-200 ${
                    isNight
                      ? "text-[#ebd089] group-hover:text-[#fae6b1]"
                      : "text-[#9e1116] group-hover:text-[#122030]"
                  }`}
                >
                  <span>Check dates &amp; rate</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
