"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ThemeMode } from "./Hero";

interface VisitSectionProps {
  mode: ThemeMode;
}

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Villa+Jhoana+Resort+1070+Ibanez+St+Carebi+Subdivision+Angono+Rizal";

export function VisitSection({ mode }: VisitSectionProps) {
  const isNight = mode === "night";

  return (
    <section
      id="contact"
      className={`relative w-full transition-colors duration-700 ${
        isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      <div
        id="location"
        className="mx-auto max-w-[1280px] px-5 pb-20 pt-4 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28"
      >
        <div
          className={`border-t pt-12 transition-colors duration-700 sm:pt-14 lg:pt-16 ${
            isNight ? "border-white/[0.09]" : "border-[#122030]/[0.09]"
          }`}
        >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Call-to-Action Column */}
          <div className="flex flex-col items-start lg:col-span-6">
            <p
              className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
              }`}
            >
              Visit Villa Jhoana
            </p>

            <h2
              className={`font-serif mt-3 text-[clamp(2.4rem,4.1vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.02em] transition-colors duration-700 ${
                isNight ? "text-[#faf6ef]" : "text-[#122030]"
              }`}
            >
              Come see the
              <br />
              water for yourself.
            </h2>

            <p
              className={`mt-5 max-w-[460px] text-[15px] leading-[1.7] transition-colors duration-700 ${
                isNight ? "text-[#d5cfc2]/82" : "text-[#4e5866]"
              }`}
            >
              Bookings are handled personally by our front desk. Call, text or
              email and we&apos;ll hold your dates, rooms and any tables by the
              pool.
            </p>

            {/* Primary & Secondary Action Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="tel:+639174535311"
                className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-[13.5px] font-semibold tabular-nums tracking-[0.01em] transition-all duration-200 ${
                  isNight
                    ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                    : "bg-[#9e1116] text-white shadow-[0_8px_24px_-8px_rgba(158,17,22,0.5)] hover:bg-[#820d11]"
                }`}
              >
                Call +63 917 453 5311
              </a>

              <a
                href="sms:+639174535311"
                className={`inline-flex items-center justify-center rounded-full border px-6 py-3 text-[13.5px] font-semibold tracking-[0.01em] transition-all duration-200 ${
                  isNight
                    ? "border-white/20 text-[#f8f4ec] hover:border-[#ebd089] hover:text-[#ebd089]"
                    : "border-[#122030]/20 text-[#122030] hover:border-[#122030] hover:bg-[#122030]/[0.04]"
                }`}
              >
                Text to reserve
              </a>
            </div>

            <Link
              href="/rooms"
              className={`group mt-6 inline-flex items-center gap-2 text-[13.5px] font-medium transition-colors duration-200 ${
                isNight
                  ? "text-[#d5cfc2]/85 hover:text-[#f2d282]"
                  : "text-[#2c3b4c] hover:text-[#9e1116]"
              }`}
            >
              <span className="border-b border-current pb-0.5">
                Or check rooms &amp; rates first
              </span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right Concierge Address Card */}
          <div className="lg:col-span-6 lg:pl-6">
            <div
              className={`rounded-[24px] border p-7 transition-all duration-700 sm:p-9 ${
                isNight
                  ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.05)]"
                  : "border-[#122030]/[0.08] bg-white shadow-[0_18px_46px_-24px_rgba(18,32,48,0.12)]"
              }`}
            >
              <p
                className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                  isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                }`}
              >
                Address
              </p>

              <p
                className={`mt-3 text-[17px] font-semibold leading-snug transition-colors duration-700 sm:text-[18px] ${
                  isNight ? "text-[#faf6ef]" : "text-[#122030]"
                }`}
              >
                1070 Ibanez St., Carebi Subdivision
              </p>
              <p
                className={`mt-1 text-[14.5px] transition-colors duration-700 ${
                  isNight ? "text-[#d5cfc2]/78" : "text-[#525b66]"
                }`}
              >
                Brgy. San Isidro, Angono, Rizal, Philippines
              </p>

              {/* Key-Value Contact Directory */}
              <div
                className={`mt-6 divide-y border-y transition-colors duration-700 ${
                  isNight
                    ? "divide-white/[0.08] border-white/[0.08]"
                    : "divide-[#122030]/[0.09] border-[#122030]/[0.09]"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3.5 text-[14px]">
                  <span
                    className={
                      isNight ? "text-[#d5cfc2]/68" : "text-[#64707d]"
                    }
                  >
                    Mobile
                  </span>
                  <a
                    href="tel:+639174535311"
                    className={`font-medium tabular-nums transition-colors duration-200 ${
                      isNight
                        ? "text-[#faf6ef] hover:text-[#ebd089]"
                        : "text-[#122030] hover:text-[#9e1116]"
                    }`}
                  >
                    +63 917 453 5311
                  </a>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3.5 text-[14px]">
                  <span
                    className={
                      isNight ? "text-[#d5cfc2]/68" : "text-[#64707d]"
                    }
                  >
                    Tel.
                  </span>
                  <span
                    className={`font-medium tabular-nums ${
                      isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                  >
                    (02) 451-0325 · 542-8975 · 703-5459
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3.5 text-[14px]">
                  <span
                    className={
                      isNight ? "text-[#d5cfc2]/68" : "text-[#64707d]"
                    }
                  >
                    Email
                  </span>
                  <a
                    href="mailto:villajhoanaresort@yahoo.com"
                    className={`font-medium transition-colors duration-200 ${
                      isNight
                        ? "text-[#faf6ef] hover:text-[#ebd089]"
                        : "text-[#122030] hover:text-[#9e1116]"
                    }`}
                  >
                    villajhoanaresort@yahoo.com
                  </a>
                </div>
              </div>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`group mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold transition-colors duration-200 ${
                  isNight
                    ? "text-[#ebd089] hover:text-[#fae6b1]"
                    : "text-[#122030] hover:text-[#9e1116]"
                }`}
              >
                <span>Get directions</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
