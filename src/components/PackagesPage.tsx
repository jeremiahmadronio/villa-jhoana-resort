"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  BedDouble,
  Clock,
  CupSoda,
  Mic,
  Moon,
  Music,
  Phone,
  Sun,
  Sunrise,
  Tent,
  Umbrella,
  Users,
  Waves,
  Wifi,
  Wine,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

type PackageTab = "all" | "swimming" | "rainy" | "venue";

const PACKAGE_TABS: { id: PackageTab; label: string }[] = [
  { id: "all", label: "All Packages" },
  { id: "swimming", label: "Swimming Rates" },
  { id: "rainy", label: "Rainy Days Promo" },
  { id: "venue", label: "Venue Rates" },
];

const SWIMMING_SESSIONS = [
  {
    id: "day-use",
    name: "Day Use",
    hours: "8:30 AM – 5:00 PM",
    adult: 125,
    kids: 85,
    icon: Sun,
    note: "Ideal for family day trips and afternoon swims",
  },
  {
    id: "whole-day",
    name: "Whole Day",
    hours: "8:30 AM – 12:00 AM",
    adult: 250,
    kids: 150,
    icon: Sunrise,
    note: "Full-day pool access from morning through midnight",
  },
  {
    id: "overnight",
    name: "Overnight",
    hours: "5:00 PM – 3:00 AM",
    adult: 200,
    kids: 100,
    icon: Moon,
    note: "Cool evening swim under the lit poolside deck",
  },
];

const SEATING_OPTIONS = [
  {
    name: "Cottage (Umbrella Type)",
    capacity: "Good for 8–10 pax",
    price: 300,
    icon: Umbrella,
  },
  {
    name: "Blue Tent",
    capacity: "4 tables · 16 chairs",
    price: 800,
    icon: Tent,
  },
  {
    name: "Red Tent",
    capacity: "3 tables",
    price: 700,
    icon: Tent,
  },
  {
    name: "Table & Chairs",
    capacity: "1 table with 4 chairs",
    price: 100,
    icon: Armchair,
  },
];

const CORKAGE_FEES = [
  {
    label: "Soft drinks",
    rate: "₱30 / bottle",
    icon: CupSoda,
  },
  {
    label: "Liquors",
    rate: "₱50 / bottle",
    icon: Wine,
  },
];

const RAINY_POOL_DAY = [
  { label: "5 persons", bonus: "Free 1 table", price: 500 },
  { label: "10 persons", bonus: "Free 2 persons", price: 1000 },
  { label: "15 persons", bonus: "Free cottage", price: 1500 },
  { label: "25 persons", bonus: "Free tent", price: 3000 },
];

const RAINY_POOL_OVERNIGHT = [
  { label: "5 persons", bonus: "Free 1 table", price: 1000 },
  { label: "10 persons", bonus: "Free 2 persons", price: 2000 },
  { label: "15 persons", bonus: "Free cottage", price: 3000 },
  { label: "25 persons", bonus: "Free tent", price: 5000 },
];

const RAINY_DAYS_ROOMS = [
  {
    roomId: "presidential-suite",
    room: "Presidential Suite",
    image: "/images/room-presidential.jpeg",
    baseTier: "Good for 4 pax with free breakfast",
    basePrice: "₱4,399",
    groupTier: "Good for 8 pax with free 1 mattress",
    groupPrice: "₱4,899",
  },
  {
    roomId: "family-room",
    room: "Family Room",
    image: "/images/rooms/family-1.jpeg",
    baseTier: "Good for 6 pax with free breakfast",
    basePrice: "₱4,399",
    groupTier: "Good for 10 pax with free 1 mattress",
    groupPrice: "₱4,899",
  },
  {
    roomId: "deluxe-a",
    room: "Deluxe A",
    image: "/images/rooms/deluxe-a-gold-4.jpeg",
    baseTier: "Good for 4 pax with free breakfast",
    basePrice: "₱3,599",
    groupTier: "Good for 8 pax with free mattress",
    groupPrice: "₱4,099",
  },
  {
    roomId: "deluxe-b",
    room: "Deluxe B",
    image: "/images/rooms/deluxe-b-1.jpeg",
    baseTier: "Good for 4 pax with free breakfast",
    basePrice: "₱2,799",
    groupTier: "Good for 8 pax with free 1 mattress",
    groupPrice: "₱3,299",
  },
  {
    roomId: "honeymoon-b",
    room: "Honeymoon Suite B",
    image: "/images/rooms/honeymoon-b-1.jpeg",
    baseTier: "Good for 2 pax per night with free breakfast",
    basePrice: "₱2,199",
    groupTier: "Good for 6 pax with free 1 mattress",
    groupPrice: "₱2,699",
  },
  {
    roomId: "deluxe-c",
    room: "Deluxe C",
    image: "/images/rooms/deluxe-c-1.jpeg",
    baseTier: "Good for 2 pax per night with free breakfast",
    basePrice: "₱1,199",
    groupTier: "Good for 6 pax with free 1 mattress",
    groupPrice: "₱1,699",
  },
];

interface VenuePackage {
  id: string;
  name: string;
  price: number;
  capacity: string;
  duration: string;
  inclusions: string[];
  featured?: boolean;
}

const VENUE_PACKAGES: VenuePackage[] = [
  {
    id: "function-hall",
    name: "Function Hall Package",
    price: 20000,
    capacity: "50–80 pax",
    duration: "8 hours use",
    inclusions: [
      "1 room (subject to availability)",
      "Good for 50–80 pax",
      "24/7 Wi-Fi zone",
      "Karaoke",
      "Back-up for tables & chairs",
      "Free swimming for 15 pax",
      "8 hours use only",
    ],
  },
  {
    id: "veranda-hall",
    name: "Veranda Hall Package",
    price: 17000,
    capacity: "100–120 pax",
    duration: "8 hours use",
    inclusions: [
      "1 room (subject to availability)",
      "Good for 100–120 pax",
      "Karaoke",
      "Lights & sound system",
      "Back-up for tables & chairs",
      "Free swimming for 15 pax",
      "8 hours use only",
    ],
  },
  {
    id: "function-veranda",
    name: "Function Hall + Veranda",
    price: 30000,
    capacity: "100–120 pax",
    duration: "8 hours use",
    inclusions: [
      "1 room (subject to availability)",
      "Good for 100–120 pax",
      "24/7 Wi-Fi zone",
      "Karaoke",
      "Lights & sound system",
      "Back-up for tables & chairs",
      "Free swimming for 20 pax",
      "8 hours use only",
    ],
  },
  {
    id: "private-pool",
    name: "Private Pool",
    price: 20000,
    capacity: "80–100 pax",
    duration: "8 hours use",
    inclusions: [
      "1 room (subject to availability)",
      "Good for 80–100 pax",
      "24/7 Wi-Fi zone",
      "Karaoke",
      "Back-up for tables & chairs",
      "Free use of all cottages",
      "8 hours use only",
    ],
  },
  {
    id: "full-resort",
    name: "Function Hall + Veranda + Private Pool",
    price: 45000,
    capacity: "100–150 pax",
    duration: "8 hours use",
    featured: true,
    inclusions: [
      "2 rooms (subject to availability)",
      "Good for 100–150 pax",
      "24/7 Wi-Fi zone",
      "Karaoke",
      "Back-up for tables & chairs",
      "Free use of all cottages",
      "Lights & sound system",
      "8 hours use only",
    ],
  },
];

function getVenueIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes("room")) return BedDouble;
  if (lower.includes("pax") && !lower.includes("swimming")) return Users;
  if (lower.includes("wi-fi") || lower.includes("wifi")) return Wifi;
  if (lower.includes("karaoke")) return Mic;
  if (lower.includes("lights") || lower.includes("sound")) return Music;
  if (lower.includes("tables") || lower.includes("chairs")) return Armchair;
  if (lower.includes("swimming")) return Waves;
  if (lower.includes("cottage")) return Umbrella;
  return Clock;
}

function formatPeso(amount: number) {
  return `₱${amount.toLocaleString("en-PH")}`;
}

export function PackagesPage() {
  const { mode } = useTheme();
  const isNight = mode === "night";
  const [activeTab, setActiveTab] = useState<PackageTab>("all");

  const showSwimming = activeTab === "all" || activeTab === "swimming";
  const showRainy = activeTab === "all" || activeTab === "rainy";
  const showVenue = activeTab === "all" || activeTab === "venue";

  const cardSurface = isNight
    ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.05)]"
    : "border-[#122030]/[0.08] bg-white shadow-[0_16px_44px_-24px_rgba(18,32,48,0.12),0_2px_6px_rgba(18,32,48,0.03)]";

  const iconBadgeClass = isNight
    ? "border-white/[0.08] bg-white/[0.06] text-[#ebd089]"
    : "border-[#122030]/[0.06] bg-[#f4f1ea] text-[#122030]/85";

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-700 ${
        isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      <Navbar />

      <main className="flex-1 pt-[76px]">
        {/* Compact Page Header aligned with Navbar (max-w-1280px) */}
        <section
          className={`border-b transition-colors duration-700 ${
            isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
          }`}
        >
          <div className="mx-auto max-w-[1280px] px-5 pb-5 pt-6 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                    isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                  }`}
                >
                  Packages
                </p>
                <h1
                  className={`font-serif mt-1 text-[clamp(1.8rem,2.8vw,2.5rem)] font-normal leading-[1.08] tracking-[-0.02em] transition-colors duration-700 ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  Swimming, promos &amp; venues.
                </h1>
              </div>

              {/* Clean Filter Tabs aligned right on desktop, left on mobile */}
              <div
                role="tablist"
                aria-label="Package categories"
                className="flex flex-wrap items-center gap-2"
              >
                {PACKAGE_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 ${
                        isActive
                          ? isNight
                            ? "bg-[#ebd089] text-[#0c1626]"
                            : "bg-[#122030] text-[#faf8f4]"
                          : isNight
                            ? "border border-white/[0.16] bg-white/[0.04] text-[#e9e4d8] hover:border-[#ebd089]/60 hover:text-[#ebd089]"
                            : "border border-[#122030]/[0.16] bg-white text-[#122030] hover:border-[#122030]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content aligned with Navbar (max-w-1280px) */}
        <div className="mx-auto max-w-[1280px] px-5 pb-20 pt-6 sm:px-8 lg:px-10">
          {/* SECTION 01: SWIMMING RATES (Top Priority) */}
          {showSwimming && (
            <section id="swimming-rates" className="scroll-mt-24">
              {activeTab === "all" && (
                <div className="mb-5 flex items-baseline justify-between gap-3">
                  <h2
                    className={`font-serif text-[26px] font-normal leading-tight tracking-[-0.015em] ${
                      isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                  >
                    Swimming Rates
                  </h2>
                  <span
                    className={`text-[12.5px] ${
                      isNight ? "text-[#d5cfc2]/68" : "text-[#5a6472]"
                    }`}
                  >
                    Walk-ins welcome · Per head
                  </span>
                </div>
              )}

              {/* 3 Swimming Session Cards */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {SWIMMING_SESSIONS.map((session) => {
                  const Icon = session.icon;
                  return (
                    <article
                      key={session.id}
                      className={`flex flex-col rounded-[22px] border p-5 transition-all duration-500 sm:p-6 ${cardSurface}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3
                            className={`font-serif text-[24px] font-normal leading-tight tracking-[-0.015em] ${
                              isNight ? "text-[#faf6ef]" : "text-[#122030]"
                            }`}
                          >
                            {session.name}
                          </h3>
                          <p
                            className={`mt-1 inline-flex items-center gap-1.5 text-[13px] font-medium tabular-nums ${
                              isNight ? "text-[#ebd089]/90" : "text-[#9e1116]"
                            }`}
                          >
                            <Clock className="h-3.5 w-3.5" />
                            <span>{session.hours}</span>
                          </p>
                        </div>

                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${iconBadgeClass}`}
                          aria-hidden="true"
                        >
                          <Icon className="h-4 w-4 stroke-[1.75]" />
                        </span>
                      </div>

                      {/* Adult & Kids Rate Rows */}
                      <div
                        className={`mt-5 divide-y rounded-[14px] px-4 ${
                          isNight
                            ? "divide-white/[0.08] bg-[#090e18]/75"
                            : "divide-[#122030]/[0.08] bg-[#faf8f4]"
                        }`}
                      >
                        <div className="flex items-baseline justify-between py-3.5">
                          <div>
                            <span className="block text-[14px] font-semibold">
                              Adult
                            </span>
                            <span
                              className={`text-[11.5px] ${
                                isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                              }`}
                            >
                              8 yrs old &amp; above
                            </span>
                          </div>
                          <div className="text-right">
                            <span
                              className={`text-[24px] font-semibold tabular-nums tracking-[-0.015em] ${
                                isNight ? "text-[#ebd089]" : "text-[#122030]"
                              }`}
                            >
                              {formatPeso(session.adult)}
                            </span>
                            <span
                              className={`ml-1 text-[12px] ${
                                isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                              }`}
                            >
                              / head
                            </span>
                          </div>
                        </div>

                        <div className="flex items-baseline justify-between py-3.5">
                          <div>
                            <span className="block text-[14px] font-semibold">
                              Kids
                            </span>
                            <span
                              className={`text-[11.5px] ${
                                isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                              }`}
                            >
                              7 yrs old &amp; below
                            </span>
                          </div>
                          <div className="text-right">
                            <span
                              className={`text-[22px] font-semibold tabular-nums tracking-[-0.015em] ${
                                isNight ? "text-[#faf6ef]" : "text-[#122030]"
                              }`}
                            >
                              {formatPeso(session.kids)}
                            </span>
                            <span
                              className={`ml-1 text-[12px] ${
                                isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                              }`}
                            >
                              / head
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Cottages, Tents & Tables + Corkage & Age Policy Split Card */}
              <div
                className={`mt-6 overflow-hidden rounded-[24px] border transition-all duration-700 ${cardSurface}`}
              >
                <div
                  className={`grid grid-cols-1 divide-y lg:grid-cols-12 lg:divide-x lg:divide-y-0 ${
                    isNight ? "divide-white/[0.08]" : "divide-[#122030]/[0.08]"
                  }`}
                >
                  {/* Left: Cottages, Tents & Tables */}
                  <div className="p-6 sm:p-8 lg:col-span-7">
                    <p
                      className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] ${
                        isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                      }`}
                    >
                      Poolside Seating
                    </p>
                    <h3
                      className={`font-serif mt-1 text-[24px] font-normal tracking-[-0.015em] ${
                        isNight ? "text-[#faf6ef]" : "text-[#122030]"
                      }`}
                    >
                      Cottages, tents &amp; tables
                    </h3>

                    <ul
                      className={`mt-5 divide-y ${
                        isNight
                          ? "divide-white/[0.08]"
                          : "divide-[#122030]/[0.08]"
                      }`}
                    >
                      {SEATING_OPTIONS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li
                            key={item.name}
                            className="flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
                          >
                            <div className="flex items-center gap-3.5">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${iconBadgeClass}`}
                                aria-hidden="true"
                              >
                                <Icon className="h-4 w-4 stroke-[1.75]" />
                              </span>
                              <div>
                                <span className="block text-[14.5px] font-semibold">
                                  {item.name}
                                </span>
                                <span
                                  className={`block text-[12.5px] ${
                                    isNight
                                      ? "text-[#d5cfc2]/68"
                                      : "text-[#5a6472]"
                                  }`}
                                >
                                  {item.capacity}
                                </span>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 text-[18px] font-semibold tabular-nums ${
                                isNight ? "text-[#ebd089]" : "text-[#122030]"
                              }`}
                            >
                              {formatPeso(item.price)}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Right: Corkage, Age Notes & Reserve CTA */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <p
                        className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] ${
                          isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                        }`}
                      >
                        Good to Know
                      </p>
                      <h3
                        className={`font-serif mt-1 text-[24px] font-normal tracking-[-0.015em] ${
                          isNight ? "text-[#faf6ef]" : "text-[#122030]"
                        }`}
                      >
                        Corkage &amp; guest notes
                      </h3>

                      {/* Corkage Rows */}
                      <ul className="mt-5 space-y-3">
                        {CORKAGE_FEES.map((fee) => {
                          const Icon = fee.icon;
                          return (
                            <li
                              key={fee.label}
                              className={`flex items-center justify-between rounded-[14px] px-4 py-3 ${
                                isNight ? "bg-[#090e18]/75" : "bg-[#faf8f4]"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span
                                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${iconBadgeClass}`}
                                  aria-hidden="true"
                                >
                                  <Icon className="h-3.5 w-3.5 stroke-[1.75]" />
                                </span>
                                <span className="text-[14px] font-medium">
                                  {fee.label}
                                </span>
                              </div>
                              <span className="text-[14.5px] font-semibold tabular-nums">
                                {fee.rate}
                              </span>
                            </li>
                          );
                        })}
                      </ul>

                      {/* Age Policy */}
                      <div
                        className={`mt-4 flex items-start gap-3 rounded-[14px] p-4 text-[13px] leading-relaxed ${
                          isNight
                            ? "bg-[#090e18]/55 text-[#d5cfc2]/80"
                            : "bg-[#f5f1e9]/85 text-[#4e5866]"
                        }`}
                      >
                        <Users
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                          }`}
                        />
                        <div>
                          <p>
                            <strong className="font-semibold">Kids rate</strong>{" "}
                            applies to guests 7 years old and below.
                          </p>
                          <p className="mt-1">
                            <strong className="font-semibold">
                              Infants (0–1 yr old)
                            </strong>{" "}
                            enter free of charge.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Direct Inquiry CTA */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href="tel:+639174535311"
                        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-all duration-200 ${
                          isNight
                            ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                            : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                        }`}
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>Reserve a cottage · +63 917 453 5311</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* SECTION 02: RAINY DAYS PROMO (Split cleanly into Pool Entrance + Room Deals) */}
          {showRainy && (
            <section
              id="rainy-days-promo"
              className={`scroll-mt-24 transition-colors duration-700 ${
                showSwimming
                  ? `mt-12 border-t pt-10 ${
                      isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                    }`
                  : ""
              }`}
            >
              {activeTab === "all" && (
                <div className="mb-5 flex items-baseline justify-between gap-3">
                  <h2
                    className={`font-serif text-[26px] font-normal leading-tight tracking-[-0.015em] ${
                      isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                  >
                    Rainy Days Promo
                  </h2>
                  <span
                    className={`text-[12.5px] ${
                      isNight ? "text-[#d5cfc2]/68" : "text-[#5a6472]"
                    }`}
                  >
                    Pool bundles &amp; overnight room deals
                  </span>
                </div>
              )}

              {/* Part A: Rainy Days Pool Entrance (Group Bundles) */}
              <div>
                <h3
                  className={`font-serif text-[20px] font-normal ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  Pool Entrance Group Promos
                </h3>

                <div
                  className={`mt-4 overflow-hidden rounded-[24px] border transition-all duration-700 ${cardSurface}`}
                >
                  <div
                    className={`grid grid-cols-1 divide-y lg:grid-cols-2 lg:divide-x lg:divide-y-0 ${
                      isNight
                        ? "divide-white/[0.08]"
                        : "divide-[#122030]/[0.08]"
                    }`}
                  >
                    {/* Day Rate */}
                    <div className="p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <h4
                            className={`font-serif text-[23px] font-normal ${
                              isNight ? "text-[#faf6ef]" : "text-[#122030]"
                            }`}
                          >
                            Day Rate
                          </h4>
                          <p
                            className={`mt-1 inline-flex items-center gap-1.5 text-[13px] font-medium tabular-nums ${
                              isNight ? "text-[#ebd089]/90" : "text-[#9e1116]"
                            }`}
                          >
                            <Clock className="h-3.5 w-3.5" />
                            <span>8:30 AM – 5:00 PM</span>
                          </p>
                        </div>
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-full border ${iconBadgeClass}`}
                          aria-hidden="true"
                        >
                          <Sun className="h-4.5 w-4.5 stroke-[1.75]" />
                        </span>
                      </div>

                      <ul
                        className={`mt-5 divide-y ${
                          isNight
                            ? "divide-white/[0.08]"
                            : "divide-[#122030]/[0.08]"
                        }`}
                      >
                        {RAINY_POOL_DAY.map((tier) => (
                          <li
                            key={tier.label}
                            className="flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
                          >
                            <div>
                              <span className="block text-[14.5px] font-semibold">
                                {tier.label}
                              </span>
                              <span
                                className={`block text-[12.5px] ${
                                  isNight
                                    ? "text-[#d5cfc2]/70"
                                    : "text-[#5a6472]"
                                }`}
                              >
                                + {tier.bonus}
                              </span>
                            </div>
                            <span
                              className={`shrink-0 text-[19px] font-semibold tabular-nums ${
                                isNight ? "text-[#ebd089]" : "text-[#122030]"
                              }`}
                            >
                              {formatPeso(tier.price)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Overnight Rate */}
                    <div className="p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <h4
                            className={`font-serif text-[23px] font-normal ${
                              isNight ? "text-[#faf6ef]" : "text-[#122030]"
                            }`}
                          >
                            Overnight Rate
                          </h4>
                          <p
                            className={`mt-1 inline-flex items-center gap-1.5 text-[13px] font-medium tabular-nums ${
                              isNight ? "text-[#ebd089]/90" : "text-[#9e1116]"
                            }`}
                          >
                            <Clock className="h-3.5 w-3.5" />
                            <span>5:00 PM – 3:00 AM</span>
                          </p>
                        </div>
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-full border ${iconBadgeClass}`}
                          aria-hidden="true"
                        >
                          <Moon className="h-4.5 w-4.5 stroke-[1.75]" />
                        </span>
                      </div>

                      <ul
                        className={`mt-5 divide-y ${
                          isNight
                            ? "divide-white/[0.08]"
                            : "divide-[#122030]/[0.08]"
                        }`}
                      >
                        {RAINY_POOL_OVERNIGHT.map((tier) => (
                          <li
                            key={tier.label}
                            className="flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
                          >
                            <div>
                              <span className="block text-[14.5px] font-semibold">
                                {tier.label}
                              </span>
                              <span
                                className={`block text-[12.5px] ${
                                  isNight
                                    ? "text-[#d5cfc2]/70"
                                    : "text-[#5a6472]"
                                }`}
                              >
                                + {tier.bonus}
                              </span>
                            </div>
                            <span
                              className={`shrink-0 text-[19px] font-semibold tabular-nums ${
                                isNight ? "text-[#ebd089]" : "text-[#122030]"
                              }`}
                            >
                              {formatPeso(tier.price)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Part B: Rainy Days Overnight Room Deals */}
              <div className="mt-10">
                <h3
                  className={`font-serif text-[20px] font-normal ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  Overnight Room Deals
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {RAINY_DAYS_ROOMS.map((promo) => (
                    <article
                      key={promo.roomId}
                      className={`group flex flex-col overflow-hidden rounded-[22px] border transition-all duration-500 ${cardSurface}`}
                    >
                      {/* Room Cover Photo (clickable straight to Room Details) */}
                      <Link
                        href={`/rooms?room=${promo.roomId}`}
                        aria-label={`View ${promo.room} photos and details`}
                        className="relative aspect-[16/10] w-full overflow-hidden"
                      >
                        <Image
                          src={promo.image}
                          alt={`${promo.room} at Villa Jhoana Resort`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
                          quality={88}
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <h4
                          className={`font-serif text-[23px] font-normal leading-tight ${
                            isNight ? "text-[#faf6ef]" : "text-[#122030]"
                          }`}
                        >
                          {promo.room}
                        </h4>

                        <div
                          className={`mt-4 divide-y rounded-[14px] px-4 ${
                            isNight
                              ? "divide-white/[0.08] bg-[#090e18]/75"
                              : "divide-[#122030]/[0.08] bg-[#faf8f4]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3 py-3">
                            <span
                              className={`text-[13px] leading-snug ${
                                isNight ? "text-[#e3ded3]/85" : "text-[#3f4a59]"
                              }`}
                            >
                              {promo.baseTier}
                            </span>
                            <span
                              className={`shrink-0 text-[18px] font-semibold tabular-nums ${
                                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }`}
                            >
                              {promo.basePrice}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-3 py-3">
                            <span
                              className={`text-[13px] leading-snug ${
                                isNight ? "text-[#e3ded3]/85" : "text-[#3f4a59]"
                              }`}
                            >
                              {promo.groupTier}
                            </span>
                            <span
                              className={`shrink-0 text-[18px] font-semibold tabular-nums ${
                                isNight ? "text-[#faf6ef]" : "text-[#122030]"
                              }`}
                            >
                              {promo.groupPrice}
                            </span>
                          </div>
                        </div>

                        <Link
                          href={`/rooms?room=${promo.roomId}`}
                          className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
                            isNight
                              ? "border-white/[0.16] bg-white/[0.04] text-[#faf6ef] hover:border-[#ebd089] hover:bg-[#ebd089]/10 hover:text-[#ebd089]"
                              : "border-[#122030]/[0.16] bg-[#faf8f4] text-[#122030] hover:border-[#122030] hover:bg-[#122030] hover:text-[#faf8f4]"
                          }`}
                        >
                          <span>View room details</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* SECTION 03: VENUE RATES (Events, Functions & Private Pool) */}
          {showVenue && (
            <section
              id="venue-rates"
              className={`scroll-mt-24 transition-colors duration-700 ${
                showSwimming || showRainy
                  ? `mt-12 border-t pt-10 ${
                      isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                    }`
                  : ""
              }`}
            >
              {activeTab === "all" && (
                <div className="mb-5 flex items-baseline justify-between gap-3">
                  <h2
                    className={`font-serif text-[26px] font-normal leading-tight tracking-[-0.015em] ${
                      isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                  >
                    Venue Rates
                  </h2>
                  <span
                    className={`text-[12.5px] ${
                      isNight ? "text-[#d5cfc2]/68" : "text-[#5a6472]"
                    }`}
                  >
                    All venue packages · 8 hours exclusive use
                  </span>
                </div>
              )}

              {/* 4 Standard Venue Packages in 2x2 Grid */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {VENUE_PACKAGES.filter((v) => !v.featured).map((venue) => (
                  <article
                    key={venue.id}
                    className={`flex flex-col rounded-[24px] border p-6 transition-all duration-500 sm:p-7 ${cardSurface}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3
                          className={`font-serif text-[25px] font-normal leading-tight tracking-[-0.015em] ${
                            isNight ? "text-[#faf6ef]" : "text-[#122030]"
                          }`}
                        >
                          {venue.name}
                        </h3>
                        <p
                          className={`mt-1.5 text-[13px] font-medium ${
                            isNight ? "text-[#d5cfc2]/72" : "text-[#5a6472]"
                          }`}
                        >
                          {venue.capacity} &nbsp;·&nbsp; {venue.duration}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <span
                          className={`block text-[24px] font-semibold leading-none tabular-nums tracking-[-0.015em] ${
                            isNight ? "text-[#ebd089]" : "text-[#122030]"
                          }`}
                        >
                          {formatPeso(venue.price)}
                        </span>
                        <span
                          className={`mt-1 block text-[11.5px] ${
                            isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                          }`}
                        >
                          8 hrs package
                        </span>
                      </div>
                    </div>

                    <ul
                      className={`mt-5 grid grid-cols-1 gap-2.5 border-t pt-5 sm:grid-cols-2 ${
                        isNight
                          ? "border-white/[0.08]"
                          : "border-[#122030]/[0.08]"
                      }`}
                    >
                      {venue.inclusions.map((inc) => {
                        const Icon = getVenueIcon(inc);
                        return (
                          <li
                            key={inc}
                            className={`flex items-center gap-2.5 text-[13.5px] leading-snug ${
                              isNight ? "text-[#e9e4d8]/88" : "text-[#243242]"
                            }`}
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${iconBadgeClass}`}
                              aria-hidden="true"
                            >
                              <Icon className="h-3.5 w-3.5 stroke-[1.75]" />
                            </span>
                            <span>{inc}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </article>
                ))}
              </div>

              {/* 5th Flagship Full-Resort Package Banner */}
              {VENUE_PACKAGES.filter((v) => v.featured).map((venue) => (
                <article
                  key={venue.id}
                  className={`mt-5 rounded-[24px] border p-6 transition-all duration-500 sm:p-8 ${
                    isNight
                      ? "border-[#ebd089]/35 bg-[#0e1627]/96 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]"
                      : "border-[#9e1116]/25 bg-white shadow-[0_20px_54px_-24px_rgba(158,17,22,0.14)]"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 border-b pb-5 sm:flex-row sm:items-end dark:border-white/[0.08]"
                    style={{
                      borderColor: isNight
                        ? "rgba(255,255,255,0.08)"
                        : "rgba(18,32,48,0.08)",
                    }}
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                          isNight
                            ? "bg-[#ebd089]/15 text-[#ebd089]"
                            : "bg-[#9e1116]/[0.08] text-[#9e1116]"
                        }`}
                      >
                        Complete Resort Exclusive
                      </span>
                      <h3
                        className={`font-serif mt-2 text-[28px] font-normal leading-tight tracking-[-0.015em] sm:text-[32px] ${
                          isNight ? "text-[#faf6ef]" : "text-[#122030]"
                        }`}
                      >
                        {venue.name}
                      </h3>
                      <p
                        className={`mt-1 text-[13.5px] font-medium ${
                          isNight ? "text-[#d5cfc2]/75" : "text-[#5a6472]"
                        }`}
                      >
                        {venue.capacity} &nbsp;·&nbsp; 2 rooms included
                        &nbsp;·&nbsp; {venue.duration}
                      </p>
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <span
                        className={`block text-[30px] font-semibold leading-none tabular-nums tracking-[-0.02em] sm:text-[34px] ${
                          isNight ? "text-[#ebd089]" : "text-[#122030]"
                        }`}
                      >
                        {formatPeso(venue.price)}
                      </span>
                      <span
                        className={`mt-1.5 block text-[12px] ${
                          isNight ? "text-[#d5cfc2]/65" : "text-[#5a6472]"
                        }`}
                      >
                        8 hours exclusive venue package
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <ul className="grid flex-1 grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-4">
                      {venue.inclusions.map((inc) => {
                        const Icon = getVenueIcon(inc);
                        return (
                          <li
                            key={inc}
                            className={`flex items-center gap-2.5 text-[13.5px] leading-snug ${
                              isNight ? "text-[#e9e4d8]/90" : "text-[#243242]"
                            }`}
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${iconBadgeClass}`}
                              aria-hidden="true"
                            >
                              <Icon className="h-3.5 w-3.5 stroke-[1.75]" />
                            </span>
                            <span>{inc}</span>
                          </li>
                        );
                      })}
                    </ul>

                    <a
                      href="tel:+639174535311"
                      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold transition-all duration-200 ${
                        isNight
                          ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                          : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                      }`}
                    >
                      <Phone className="h-4 w-4" />
                      <span>Inquire for event date</span>
                    </a>
                  </div>
                </article>
              ))}
            </section>
          )}
        </div>
      </main>

      <Footer mode={mode} />
    </div>
  );
}
