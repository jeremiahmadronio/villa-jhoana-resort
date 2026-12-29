"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VillaLogo } from "./VillaLogo";
import type { ThemeMode } from "./Hero";

interface FooterProps {
  mode: ThemeMode;
}

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
];

const PACKAGE_LINKS = [
  { label: "Swimming Rates", href: "/packages#swimming-rates" },
  { label: "Rainy Days Promo", href: "/packages#rainy-days-promo" },
  { label: "Venue Rates", href: "/packages#venue-rates" },
  { label: "Feedback", href: "/feedback" },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Villa+Jhoana+Resort+1070+Ibanez+St+Carebi+Subdivision+Angono+Rizal";

export function Footer({ mode }: FooterProps) {
  const isNight = mode === "night";

  return (
    <footer
      className={`relative w-full border-t transition-colors duration-700 ${
        isNight
          ? "border-white/[0.08] bg-[#060a12] text-[#f8f4ec]"
          : "border-[#122030]/[0.09] bg-[#f1ece3] text-[#122030]"
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 pb-8 pt-12 sm:px-8 lg:px-10 lg:pt-14">
        {/* Balanced 4-Column Footer Grid (equal visual height) */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="flex flex-col items-start lg:col-span-4 lg:pr-6">
            <Link href="/" aria-label="Back to home — Villa Jhoana Resort">
              <VillaLogo mode={mode} className="text-[34px]" />
            </Link>

            <p
              className={`font-serif mt-4 text-[17px] italic transition-colors duration-700 ${
                isNight ? "text-[#f2d282]" : "text-[#122030]"
              }`}
            >
              &ldquo;Live like your own mansion.&rdquo;
            </p>

            <p
              className={`mt-2.5 max-w-[300px] text-[13.5px] leading-[1.65] transition-colors duration-700 ${
                isNight ? "text-[#d5cfc2]/72" : "text-[#525b66]"
              }`}
            >
              A private pool resort in Angono, Rizal — seven rooms, lagoon
              swimming pools, and event venues.
            </p>
          </div>

          {/* Column 2: Explore (4 links) */}
          <div className="lg:col-span-2">
            <h3
              className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                isNight ? "text-[#d5cfc2]/55" : "text-[#6b7582]"
              }`}
            >
              Explore
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-[14px] transition-colors duration-200 ${
                      isNight
                        ? "text-[#ebe6da]/82 hover:text-[#ebd089]"
                        : "text-[#2c3b4c] hover:text-[#9e1116]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Packages & More (4 links — matches Explore height) */}
          <div className="lg:col-span-2">
            <h3
              className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                isNight ? "text-[#d5cfc2]/55" : "text-[#6b7582]"
              }`}
            >
              Packages
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {PACKAGE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-[14px] transition-colors duration-200 ${
                      isNight
                        ? "text-[#ebe6da]/82 hover:text-[#ebd089]"
                        : "text-[#2c3b4c] hover:text-[#9e1116]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Visit & Contact (all contact info in one clean column) */}
          <div className="lg:col-span-4">
            <h3
              className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                isNight ? "text-[#d5cfc2]/55" : "text-[#6b7582]"
              }`}
            >
              Visit &amp; Contact
            </h3>

            <div
              className={`mt-4 flex flex-col gap-2.5 text-[13.5px] leading-[1.6] transition-colors duration-700 ${
                isNight ? "text-[#d5cfc2]/80" : "text-[#3f4b59]"
              }`}
            >
              <p>
                1070 Ibanez St., Carebi Subdivision, Brgy. San Isidro, Angono,
                Rizal
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href="tel:+639174535311"
                  className={`font-semibold tabular-nums transition-colors duration-200 ${
                    isNight
                      ? "text-[#faf6ef] hover:text-[#ebd089]"
                      : "text-[#122030] hover:text-[#9e1116]"
                  }`}
                >
                  +63 917 453 5311
                </a>
                <a
                  href="mailto:villajhoanaresort@yahoo.com"
                  className={`transition-colors duration-200 ${
                    isNight ? "hover:text-[#ebd089]" : "hover:text-[#9e1116]"
                  }`}
                >
                  villajhoanaresort@yahoo.com
                </a>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-5">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex items-center gap-1 font-semibold transition-colors duration-200 ${
                    isNight
                      ? "text-[#ebd089] hover:text-[#fae6b1]"
                      : "text-[#122030] hover:text-[#9e1116]"
                  }`}
                >
                  <span>Get directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <Link
                  href="/contact"
                  className={`font-semibold transition-colors duration-200 ${
                    isNight
                      ? "text-[#ebe6da]/85 hover:text-[#ebd089]"
                      : "text-[#2c3b4c] hover:text-[#9e1116]"
                  }`}
                >
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div
          className={`mt-10 flex flex-col justify-between gap-2 border-t pt-5 text-[12px] transition-colors duration-700 sm:flex-row sm:items-center ${
            isNight
              ? "border-white/[0.08] text-[#d5cfc2]/55"
              : "border-[#122030]/[0.09] text-[#6b7582]"
          }`}
        >
          <p>&copy; 2026 Villa Jhoana Resort &middot; Angono, Rizal</p>
          <p>24-hour front desk &middot; Walk-ins welcome</p>
        </div>
      </div>
    </footer>
  );
}
