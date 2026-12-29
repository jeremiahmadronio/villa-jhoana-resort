"use client";

import React from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Villa+Jhoana+Resort+1070+Ibanez+St+Carebi+Subdivision+Angono+Rizal";

const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Villa+Jhoana+Resort,+1070+Ibanez+St,+Carebi+Subdivision,+Angono,+Rizal&t=&z=16&ie=UTF8&iwloc=&output=embed";

const ARRIVAL_STEPS = [
  {
    number: "01",
    title: "From Manila",
    body: "Take Ortigas Avenue Extension through Cainta and Taytay, then head into Angono. We're inside Carebi Subdivision in Brgy. San Isidro, around an hour outside rush hour.",
  },
  {
    number: "02",
    title: "At the gate",
    body: "Look for the Carebi Subdivision entrance, then follow the signs toward Villa Jhoana. Free on-site parking is available for overnight guests and day visitors.",
  },
  {
    number: "03",
    title: "When to arrive",
    body: "The front desk is open 24 hours, every day. Check-in is from 2:00 PM and check-out is until 12:00 NN. Come early for a day tour and stay for dinner.",
  },
];

export function LocationPage() {
  const { mode } = useTheme();
  const isNight = mode === "night";

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-700 ${
        isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      <Navbar />

      <main className="flex-1 pt-[76px]">
        {/* Compact Editorial Page Header */}
        <section
          className={`border-b transition-colors duration-700 ${
            isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
          }`}
        >
          <div className="mx-auto max-w-[1280px] px-5 pb-6 pt-7 sm:px-8 sm:pb-7 sm:pt-8 lg:px-10">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
              <div>
                <p
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                    isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                  }`}
                >
                  Location
                </p>
                <h1
                  className={`font-serif mt-1.5 text-[clamp(1.9rem,3vw,2.75rem)] font-normal leading-[1.08] tracking-[-0.02em] transition-colors duration-700 ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  Angono, Rizal, an hour from the city.
                </h1>
              </div>

              <p
                className={`max-w-[340px] text-[13.5px] leading-[1.6] transition-colors duration-700 lg:text-right ${
                  isNight ? "text-[#d5cfc2]/75" : "text-[#525b66]"
                }`}
              >
                1070 Ibanez St. inside Carebi Subdivision, Brgy. San Isidro.
                Free on-site parking for guests and day visitors.
              </p>
            </div>
          </div>
        </section>

        {/* Map & Concierge Address Grid */}
        <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-7 sm:px-8 sm:pt-9 lg:px-10 lg:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
            {/* Embedded Google Map */}
            <div
              className={`relative min-h-[380px] overflow-hidden rounded-[24px] border transition-all duration-700 sm:min-h-[440px] lg:col-span-7 lg:min-h-[520px] ${
                isNight
                  ? "border-white/[0.1] bg-[#0e1627] shadow-[0_22px_54px_-24px_rgba(0,0,0,0.72)]"
                  : "border-[#122030]/[0.08] bg-white shadow-[0_18px_46px_-24px_rgba(18,32,48,0.14)]"
              }`}
            >
              <iframe
                title="Villa Jhoana Resort Google Map"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className={`h-full w-full border-0 transition-all duration-700 ${
                  isNight
                    ? "invert-[0.9] hue-rotate-180 contrast-[0.92] brightness-[0.92]"
                    : ""
                }`}
              />
            </div>

            {/* Address & Front Desk Card */}
            <div
              className={`flex flex-col rounded-[24px] border p-7 transition-all duration-700 sm:p-8 lg:col-span-5 ${
                isNight
                  ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.05)]"
                  : "border-[#122030]/[0.08] bg-white shadow-[0_18px_46px_-24px_rgba(18,32,48,0.12),0_2px_6px_rgba(18,32,48,0.03)]"
              }`}
            >
              <p
                className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                  isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                }`}
              >
                Address
              </p>

              <h2
                className={`font-serif mt-2.5 text-[26px] font-normal leading-tight tracking-[-0.015em] transition-colors duration-700 ${
                  isNight ? "text-[#faf6ef]" : "text-[#122030]"
                }`}
              >
                Villa Jhoana Resort
              </h2>

              <p
                className={`mt-2 text-[14.5px] leading-relaxed transition-colors duration-700 ${
                  isNight ? "text-[#d5cfc2]/80" : "text-[#525b66]"
                }`}
              >
                1070 Ibanez St., Carebi Subdivision
                <br />
                Brgy. San Isidro, Angono, Rizal, Philippines
              </p>

              {/* Contact Key-Value Rows */}
              <div
                className={`mt-6 divide-y border-y transition-colors duration-700 ${
                  isNight
                    ? "divide-white/[0.08] border-white/[0.08]"
                    : "divide-[#122030]/[0.08] border-[#122030]/[0.08]"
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
                    Landlines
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

                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3.5 text-[14px]">
                  <span
                    className={
                      isNight ? "text-[#d5cfc2]/68" : "text-[#64707d]"
                    }
                  >
                    Front desk
                  </span>
                  <span
                    className={`font-medium ${
                      isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                  >
                    Open 24 hours, every day
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3.5 text-[14px]">
                  <span
                    className={
                      isNight ? "text-[#d5cfc2]/68" : "text-[#64707d]"
                    }
                  >
                    Check-in
                  </span>
                  <span
                    className={`font-medium tabular-nums ${
                      isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                  >
                    2:00 PM · Check-out 12:00 NN
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-all duration-200 ${
                    isNight
                      ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                      : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                  }`}
                >
                  <span>Get directions</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <a
                  href="tel:+639174535311"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                    isNight
                      ? "border-white/[0.15] text-[#e9e4d8] hover:border-[#ebd089]/60 hover:text-[#ebd089]"
                      : "border-[#122030]/[0.14] text-[#2c3b4c] hover:border-[#122030]/40 hover:text-[#122030]"
                  }`}
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call the front desk</span>
                </a>
              </div>

              <p
                className={`mt-4 text-[11.5px] leading-relaxed transition-colors duration-700 ${
                  isNight ? "text-[#d5cfc2]/55" : "text-[#64707d]"
                }`}
              >
                The map loads from Google Maps. If it doesn&apos;t show on your
                connection, use &ldquo;Get directions&rdquo; instead.
              </p>
            </div>
          </div>
        </section>

        {/* Getting Here — 3-Column Editorial Arrival Guide */}
        <section className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-8 lg:px-10 lg:pb-28">
          <h2
            className={`font-serif text-[clamp(2rem,3vw,2.7rem)] font-normal leading-[1.1] tracking-[-0.02em] transition-colors duration-700 ${
              isNight ? "text-[#faf6ef]" : "text-[#122030]"
            }`}
          >
            Getting here
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {ARRIVAL_STEPS.map((step) => (
              <div
                key={step.number}
                className={`border-t pt-6 transition-colors duration-700 ${
                  isNight ? "border-white/[0.1]" : "border-[#122030]/[0.1]"
                }`}
              >
                <div className="flex items-baseline gap-2.5">
                  <span
                    className={`text-[11px] font-semibold tabular-nums tracking-[0.14em] transition-colors duration-700 ${
                      isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <h3
                    className={`text-[16px] font-semibold tracking-[-0.01em] transition-colors duration-700 ${
                      isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>
                <p
                  className={`mt-3 text-[14px] leading-[1.7] transition-colors duration-700 ${
                    isNight ? "text-[#d5cfc2]/80" : "text-[#525b66]"
                  }`}
                >
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer mode={mode} />
    </div>
  );
}
