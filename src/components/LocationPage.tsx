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
    body: "The front desk is open 24 hours, every day. Check-in is from 2:00 PM and check-out is until 12:00 NN. Day swim starts at 8:30 AM, and overnight swimming runs until 3:00 AM.",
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
          <div className="mx-auto max-w-[1280px] px-5 pb-5 pt-6 sm:px-8 sm:pb-7 sm:pt-8 lg:px-10">
            <div>
              <p
                className={`text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                  isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                }`}
              >
                Location
              </p>
              <h1
                className={`font-serif mt-1 text-[clamp(1.6rem,6vw,2.1rem)] font-normal leading-[1.08] tracking-[-0.02em] transition-colors duration-700 sm:mt-1.5 sm:text-[clamp(1.9rem,3vw,2.75rem)] ${
                  isNight ? "text-[#faf6ef]" : "text-[#122030]"
                }`}
              >
                Angono, Rizal, an hour from the city.
              </h1>
            </div>
          </div>
        </section>

        {/* Map & Concierge Address Grid */}
        <section className="mx-auto max-w-[1280px] px-5 pb-12 pt-5 sm:px-8 sm:pb-16 sm:pt-8 lg:px-10 lg:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-7 lg:grid-cols-12">
            {/* Embedded Google Map */}
            <div
              className={`relative h-[260px] overflow-hidden rounded-[20px] border transition-all duration-700 sm:h-[380px] sm:rounded-[24px] lg:col-span-7 lg:h-auto lg:min-h-[480px] ${
                isNight
                  ? "border-white/[0.1] bg-[#0e1627] shadow-[0_22px_54px_-24px_rgba(0,0,0,0.72)]"
                  : "border-[#122030]/[0.08] bg-white shadow-[0_18px_46px_-24px_rgba(18,32,48,0.14)]"
              }`}
            >
              <iframe
                title="Villa Jhoana Resort Google Map"
                src={MAPS_EMBED_URL}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ width: "100%", height: "100%", border: 0 }}
                className={`absolute inset-0 block h-full w-full ${
                  isNight
                    ? "invert-[0.9] hue-rotate-180 contrast-[0.92] brightness-[0.92]"
                    : ""
                }`}
              />
            </div>

            {/* Address & Front Desk Card */}
            <div
              className={`flex flex-col rounded-[20px] border p-5 transition-all duration-700 sm:rounded-[24px] sm:p-8 lg:col-span-5 ${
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

              {/* Action Buttons (50/50 side-by-side on mobile, stacked on sm+) */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:flex-col">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-200 sm:gap-2 sm:px-5 sm:py-3 sm:text-[13.5px] ${
                    isNight
                      ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                      : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                  }`}
                >
                  <span>Directions</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <a
                  href="tel:+639174535311"
                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-[13px] font-medium transition-all duration-200 sm:gap-2 sm:px-5 ${
                    isNight
                      ? "border-white/[0.15] text-[#e9e4d8] hover:border-[#ebd089]/60 hover:text-[#ebd089]"
                      : "border-[#122030]/[0.14] text-[#2c3b4c] hover:border-[#122030]/40 hover:text-[#122030]"
                  }`}
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call desk</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Getting Here — 3-Column Editorial Arrival Guide */}
        <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28">
          <h2
            className={`font-serif text-[clamp(1.6rem,6vw,2.1rem)] font-normal leading-[1.1] tracking-[-0.02em] transition-colors duration-700 sm:text-[clamp(2rem,3vw,2.7rem)] ${
              isNight ? "text-[#faf6ef]" : "text-[#122030]"
            }`}
          >
            Getting here
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:mt-8 sm:gap-8 md:grid-cols-3 lg:gap-10">
            {ARRIVAL_STEPS.map((step) => (
              <div
                key={step.number}
                className={`border-t pt-4 transition-colors duration-700 sm:pt-6 ${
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
                    className={`text-[15.5px] font-semibold tracking-[-0.01em] transition-colors duration-700 sm:text-[16px] ${
                      isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>
                <p
                  className={`mt-2 text-[13.5px] leading-[1.65] transition-colors duration-700 sm:mt-3 sm:text-[14px] sm:leading-[1.7] ${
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
