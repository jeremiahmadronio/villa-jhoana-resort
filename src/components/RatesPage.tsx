"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Check,
  Copy,
  Image as ImageIcon,
  Minus,
  Phone,
  Plus,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface RoomOffer {
  id: string;
  name: string;
  price: number;
  guests: number;
  beds: string;
  description: string;
  amenities: string[];
  image?: string;
  promoNote?: string;
}

const ROOMS: RoomOffer[] = [
  {
    id: "deluxe-c",
    name: "Deluxe C",
    price: 2399,
    guests: 2,
    beds: "1 queen bed",
    description:
      "A bright, comfortable room for two with a queen bed and a cable flat-screen TV for slow mornings.",
    amenities: [
      "1 queen bed",
      "Air conditioning",
      "Bathroom with shower",
      "Cable flat-screen TV",
      "Free Wi-Fi in room",
    ],
    promoNote: "Rainy Days Promo · ₱1,199",
  },
  {
    id: "honeymoon-b",
    name: "Honeymoon Suite B",
    price: 2799,
    guests: 2,
    beds: "1 queen bed",
    description:
      "A warm, intimate suite for couples with a queen bed, soft lighting, and coffee-and-tea facilities.",
    amenities: [
      "1 queen bed",
      "Air conditioning",
      "Bathroom with shower",
      "Coffee & tea facilities",
      "Free Wi-Fi in room",
    ],
  },
  {
    id: "deluxe-b",
    name: "Deluxe B",
    price: 3499,
    guests: 4,
    beds: "2 queen beds",
    description:
      "Two queen beds and room for four — ideal for families and barkadas, with a vanity mirror, flat-screen TV, and seating corner.",
    amenities: [
      "2 queen beds",
      "Air conditioning",
      "Bathroom with shower",
      "Cable flat-screen TV",
      "Free Wi-Fi in room",
    ],
    image: "/images/room-deluxe-b.jpeg",
  },
  {
    id: "honeymoon-a",
    name: "Honeymoon Suite A",
    price: 3699,
    guests: 4,
    beds: "2 queen beds",
    description:
      "A step up for couples or small families: two queen beds, soft drapes, a sitting nook, and coffee-and-tea facilities.",
    amenities: [
      "2 queen beds",
      "Air conditioning",
      "Bathroom with shower",
      "Coffee & tea facilities",
      "Free Wi-Fi in room",
    ],
  },
  {
    id: "deluxe-a",
    name: "Deluxe A",
    price: 4099,
    guests: 4,
    beds: "2 queen beds",
    description:
      "Spacious two-queen-bed room just a few steps from the pool deck and function hall.",
    amenities: [
      "2 queen beds",
      "Air conditioning",
      "Bathroom with shower",
      "Cable flat-screen TV",
      "Free Wi-Fi in room",
    ],
  },
  {
    id: "family-room",
    name: "Family Room",
    price: 4399,
    guests: 6,
    beds: "3 queen beds",
    description:
      "Spacious comfort built for groups of six, with generous floor space, warm arches, and a private lounge nook.",
    amenities: [
      "3 queen beds",
      "Air conditioning",
      "Bathroom with shower",
      "Coffee & tea facilities",
      "Free Wi-Fi in room",
    ],
    image: "/images/room-family.jpeg",
    promoNote: "Rainy Days Promo rate · with breakfast for 6",
  },
  {
    id: "presidential-suite",
    name: "Presidential Suite",
    price: 4899,
    guests: 4,
    beds: "2 queen beds",
    description:
      "The finest suite in the villa: signature royal gold-carved bed, sitting area, coffee-and-tea station, and hair dryer.",
    amenities: [
      "2 queen beds",
      "Air conditioning",
      "Bathroom with shower",
      "Hair dryer",
      "Coffee & tea facilities",
      "Free Wi-Fi in room",
    ],
    image: "/images/room-presidential.jpeg",
  },
];

function toDateInputValue(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatShortDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return "";
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function formatPeso(amount: number) {
  return `₱${amount.toLocaleString("en-PH")}`;
}

export function RatesPage() {
  const { mode } = useTheme();
  const isNight = mode === "night";

  const defaultCheckIn = useMemo(() => toDateInputValue(new Date()), []);
  const defaultCheckOut = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toDateInputValue(d);
  }, []);

  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);

  const nights = useMemo(() => {
    const [y1, m1, d1] = checkIn.split("-").map(Number);
    const [y2, m2, d2] = checkOut.split("-").map(Number);
    if (!y1 || !y2) return 1;
    const t1 = new Date(y1, m1 - 1, d1).getTime();
    const t2 = new Date(y2, m2 - 1, d2).getTime();
    const diff = Math.round((t2 - t1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    if (value >= checkOut) {
      const [y, m, d] = value.split("-").map(Number);
      if (y && m && d) {
        const next = new Date(y, m - 1, d + 1);
        setCheckOut(toDateInputValue(next));
      }
    }
  };

  const updateCount = (id: string, delta: number) => {
    setCounts((prev) => {
      const next = Math.max(0, Math.min(7, (prev[id] ?? 0) + delta));
      const updated = { ...prev };
      if (next === 0) {
        delete updated[id];
      } else {
        updated[id] = next;
      }
      return updated;
    });
  };

  const selectedRooms = useMemo(
    () =>
      ROOMS.filter((r) => (counts[r.id] ?? 0) > 0).map((r) => ({
        ...r,
        qty: counts[r.id] ?? 0,
        subtotal: r.price * (counts[r.id] ?? 0) * nights,
      })),
    [counts, nights]
  );

  const totalAmount = useMemo(
    () => selectedRooms.reduce((sum, item) => sum + item.subtotal, 0),
    [selectedRooms]
  );

  const handleCopySummary = async () => {
    const lines = [
      "Villa Jhoana Resort — Booking Inquiry",
      `Check-in: ${formatShortDate(checkIn)} (from 2:00 PM)`,
      `Check-out: ${formatShortDate(checkOut)} (until 12:00 NN)`,
      `Duration: ${nights} ${nights === 1 ? "night" : "nights"}`,
      "",
      ...(selectedRooms.length > 0
        ? [
            "Rooms:",
            ...selectedRooms.map(
              (r) =>
                `- ${r.qty}x ${r.name} (${formatPeso(r.price)}/night) = ${formatPeso(r.subtotal)}`
            ),
            "",
            `Estimated Total: ${formatPeso(totalAmount)} (includes taxes & fees)`,
          ]
        : ["Rooms: Not yet selected"]),
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const cardSurface = isNight
    ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.05)]"
    : "border-[#122030]/[0.08] bg-white shadow-[0_16px_44px_-24px_rgba(18,32,48,0.12),0_2px_6px_rgba(18,32,48,0.03)]";

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-700 ${
        isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      <Navbar />

      <main className="flex-1 pt-[76px]">
        {/* Page Header */}
        <section
          className={`border-b transition-colors duration-700 ${
            isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
          }`}
        >
          <div className="mx-auto max-w-[1280px] px-5 pb-10 pt-12 sm:px-8 sm:pb-12 sm:pt-14 lg:px-10">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="max-w-[580px]">
                <p
                  className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                    isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                  }`}
                >
                  Rooms &amp; Rates
                </p>
                <h1
                  className={`font-serif mt-3 text-[clamp(2.3rem,4vw,3.45rem)] font-normal leading-[1.06] tracking-[-0.02em] transition-colors duration-700 ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  Seven rooms. Pick your stay.
                </h1>
              </div>

              <p
                className={`max-w-[360px] text-[14px] leading-[1.68] transition-colors duration-700 lg:text-right ${
                  isNight ? "text-[#d5cfc2]/78" : "text-[#525b66]"
                }`}
              >
                Select your dates and add rooms below to build an instant
                estimate — no online payment needed.
              </p>
            </div>
          </div>
        </section>

        {/* Main Estimator Grid */}
        <section className="mx-auto max-w-[1280px] px-5 pb-24 pt-9 sm:px-8 sm:pt-11 lg:px-10 lg:pb-28">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Date Picker + 7 Room Cards */}
            <div className="flex flex-col gap-6 lg:col-span-8">
              {/* Date Selection Card */}
              <div
                className={`rounded-[22px] border p-5 transition-all duration-700 sm:p-6 ${cardSurface}`}
              >
                <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[1fr_1fr_auto]">
                  <div>
                    <label
                      htmlFor="check-in-date"
                      className={`block text-[12px] font-semibold tracking-[0.01em] ${
                        isNight ? "text-[#e9e4d8]/85" : "text-[#122030]"
                      }`}
                    >
                      Check-in
                    </label>
                    <div className="relative mt-2">
                      <input
                        id="check-in-date"
                        type="date"
                        value={checkIn}
                        min={defaultCheckIn}
                        onChange={(e) => handleCheckInChange(e.target.value)}
                        className={`w-full rounded-full border px-4 py-2.5 text-[14px] tabular-nums transition-colors focus:outline-none ${
                          isNight
                            ? "border-white/[0.14] bg-[#090e18] text-[#faf6ef] focus:border-[#ebd089] [color-scheme:dark]"
                            : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#122030] focus:border-[#122030]"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="check-out-date"
                      className={`block text-[12px] font-semibold tracking-[0.01em] ${
                        isNight ? "text-[#e9e4d8]/85" : "text-[#122030]"
                      }`}
                    >
                      Check-out
                    </label>
                    <div className="relative mt-2">
                      <input
                        id="check-out-date"
                        type="date"
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className={`w-full rounded-full border px-4 py-2.5 text-[14px] tabular-nums transition-colors focus:outline-none ${
                          isNight
                            ? "border-white/[0.14] bg-[#090e18] text-[#faf6ef] focus:border-[#ebd089] [color-scheme:dark]"
                            : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#122030] focus:border-[#122030]"
                        }`}
                      />
                    </div>
                  </div>

                  <div
                    className={`inline-flex h-[44px] items-center justify-center gap-2 rounded-full px-5 text-[13.5px] font-semibold tabular-nums transition-colors duration-700 ${
                      isNight
                        ? "bg-[#ebd089]/15 text-[#ebd089]"
                        : "bg-[#f1ece3] text-[#122030]"
                    }`}
                  >
                    <Calendar className="h-3.5 w-3.5 opacity-75" />
                    <span>
                      {nights} {nights === 1 ? "night" : "nights"}
                    </span>
                  </div>
                </div>

                <p
                  className={`mt-4 text-[13px] leading-relaxed transition-colors duration-700 ${
                    isNight ? "text-[#d5cfc2]/68" : "text-[#64707d]"
                  }`}
                >
                  Check-in from 2:00 PM, check-out until 12:00 NN. All rates are
                  in Philippine pesos (₱) and include taxes and fees.
                </p>
              </div>

              {/* 7 Room Cards */}
              {ROOMS.map((room) => {
                const qty = counts[room.id] ?? 0;
                return (
                  <article
                    key={room.id}
                    className={`grid grid-cols-1 overflow-hidden rounded-[24px] border transition-all duration-500 md:grid-cols-[260px_1fr] lg:grid-cols-[275px_1fr] ${cardSurface}`}
                  >
                    {/* Room Photo or Clean Placeholder */}
                    <div
                      className={`relative min-h-[220px] w-full overflow-hidden md:min-h-full ${
                        !room.image
                          ? isNight
                            ? "flex items-center justify-center bg-[#121c30]"
                            : "flex items-center justify-center bg-[#f1ece3]"
                          : ""
                      }`}
                    >
                      {room.image ? (
                        <Image
                          src={room.image}
                          alt={`${room.name} at Villa Jhoana Resort`}
                          fill
                          sizes="(max-width: 768px) 100vw, 275px"
                          quality={90}
                          className="object-cover object-center"
                        />
                      ) : (
                        <ImageIcon
                          className={`h-7 w-7 stroke-[1.35] ${
                            isNight ? "text-white/20" : "text-[#122030]/20"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {/* Room Details */}
                    <div className="flex flex-col p-6 sm:p-7">
                      {/* Title & Rate Header (Cleanly Aligned) */}
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2
                            className={`font-serif text-[25px] font-normal leading-tight tracking-[-0.015em] transition-colors duration-700 sm:text-[27px] ${
                              isNight ? "text-[#faf6ef]" : "text-[#122030]"
                            }`}
                          >
                            {room.name}
                          </h2>
                          <p
                            className={`mt-1.5 text-[12.5px] font-medium transition-colors duration-700 ${
                              isNight ? "text-[#d5cfc2]/68" : "text-[#64707d]"
                            }`}
                          >
                            Up to {room.guests} guests &nbsp;·&nbsp; {room.beds}{" "}
                            &nbsp;·&nbsp; Non-refundable
                          </p>
                        </div>

                        <div className="shrink-0 text-right">
                          <span
                            className={`block text-[22px] font-semibold leading-none tabular-nums tracking-[-0.015em] transition-colors duration-700 sm:text-[24px] ${
                              isNight ? "text-[#ebd089]" : "text-[#122030]"
                            }`}
                          >
                            {formatPeso(room.price)}
                          </span>
                          <span
                            className={`mt-1 block text-[11.5px] transition-colors duration-700 ${
                              isNight ? "text-[#d5cfc2]/62" : "text-[#64707d]"
                            }`}
                          >
                            per night · {room.guests} guests
                          </span>
                        </div>
                      </div>

                      {room.promoNote && (
                        <p
                          className={`mt-2.5 text-[12px] font-medium transition-colors duration-700 ${
                            isNight ? "text-[#ebd089]/90" : "text-[#9e1116]"
                          }`}
                        >
                          {room.promoNote}
                        </p>
                      )}

                      {/* Concise Description */}
                      <p
                        className={`mt-3.5 text-[14px] leading-[1.65] transition-colors duration-700 ${
                          isNight ? "text-[#d5cfc2]/82" : "text-[#4e5866]"
                        }`}
                      >
                        {room.description}
                      </p>

                      {/* 2-Column Amenities List */}
                      <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
                        {room.amenities.map((amenity) => (
                          <li
                            key={amenity}
                            className={`flex items-center gap-2 text-[13px] transition-colors duration-700 ${
                              isNight ? "text-[#e9e4d8]/82" : "text-[#2c3b4c]"
                            }`}
                          >
                            <Check
                              className={`h-3.5 w-3.5 shrink-0 stroke-[2] ${
                                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{amenity}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Quantity Stepper Footer */}
                      <div
                        className={`mt-6 flex items-center justify-between border-t pt-4 transition-colors duration-700 ${
                          isNight
                            ? "border-white/[0.08]"
                            : "border-[#122030]/[0.08]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-[13px] font-medium ${
                              isNight ? "text-[#d5cfc2]/75" : "text-[#525b66]"
                            }`}
                          >
                            Rooms
                          </span>

                          <div
                            className={`inline-flex items-center gap-2 rounded-full border p-1 transition-colors ${
                              isNight
                                ? "border-white/[0.14] bg-[#090e18]"
                                : "border-[#122030]/[0.12] bg-[#faf8f4]"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => updateCount(room.id, -1)}
                              disabled={qty === 0}
                              aria-label={`Remove one ${room.name}`}
                              className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                                isNight
                                  ? "text-[#faf6ef] hover:bg-white/10"
                                  : "text-[#122030] hover:bg-[#122030]/10"
                              }`}
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>

                            <span className="min-w-[20px] text-center text-[13.5px] font-semibold tabular-nums">
                              {qty}
                            </span>

                            <button
                              type="button"
                              onClick={() => updateCount(room.id, 1)}
                              aria-label={`Add one ${room.name}`}
                              className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors ${
                                isNight
                                  ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                                  : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                              }`}
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {qty > 0 && (
                          <span
                            className={`text-[13.5px] font-semibold tabular-nums ${
                              isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                            }`}
                          >
                            {formatPeso(room.price * qty * nights)}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Bottom Fine Print */}
              <p
                className={`pt-2 text-[12.5px] leading-relaxed transition-colors duration-700 ${
                  isNight ? "text-[#d5cfc2]/60" : "text-[#64707d]"
                }`}
              >
                Rates shown follow our published room rates and include taxes
                and fees. All rooms are non-refundable. Holiday dates, extra
                mattresses and extra guests may change the total. The front desk
                will confirm the final amount when you reserve.
              </p>
            </div>

            {/* Right Sticky Sidebar: Your Stay Summary */}
            <aside className="lg:sticky lg:top-[96px] lg:col-span-4">
              <div
                className={`rounded-[24px] border p-6 transition-all duration-700 sm:p-7 ${cardSurface}`}
              >
                <h2
                  className={`font-serif text-[24px] font-normal tracking-[-0.015em] transition-colors duration-700 ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  Your stay
                </h2>

                {/* Date Summary Box */}
                <div
                  className={`mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-[16px] p-4 transition-colors duration-700 ${
                    isNight ? "bg-[#090e18]/80" : "bg-[#f5f1e9]"
                  }`}
                >
                  <div>
                    <span
                      className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isNight ? "text-[#d5cfc2]/60" : "text-[#64707d]"
                      }`}
                    >
                      In
                    </span>
                    <span className="mt-0.5 block text-[14px] font-semibold">
                      {formatShortDate(checkIn)}
                    </span>
                    <span
                      className={`block text-[11.5px] ${
                        isNight ? "text-[#d5cfc2]/60" : "text-[#64707d]"
                      }`}
                    >
                      from 2:00 PM
                    </span>
                  </div>

                  <ArrowRight
                    className={`h-3.5 w-3.5 ${
                      isNight ? "text-[#d5cfc2]/45" : "text-[#64707d]/60"
                    }`}
                  />

                  <div className="text-right">
                    <span
                      className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isNight ? "text-[#d5cfc2]/60" : "text-[#64707d]"
                      }`}
                    >
                      Out
                    </span>
                    <span className="mt-0.5 block text-[14px] font-semibold">
                      {formatShortDate(checkOut)}
                    </span>
                    <span
                      className={`block text-[11.5px] ${
                        isNight ? "text-[#d5cfc2]/60" : "text-[#64707d]"
                      }`}
                    >
                      until 12:00 NN
                    </span>
                  </div>
                </div>

                <p
                  className={`mt-3 text-[12.5px] font-medium tabular-nums ${
                    isNight ? "text-[#d5cfc2]/72" : "text-[#525b66]"
                  }`}
                >
                  {nights} {nights === 1 ? "night" : "nights"}
                </p>

                {/* Selected Rooms List */}
                <div
                  className={`mt-5 border-t pt-5 transition-colors duration-700 ${
                    isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                  }`}
                >
                  <span
                    className={`block text-[10.5px] font-semibold uppercase tracking-[0.16em] ${
                      isNight ? "text-[#d5cfc2]/60" : "text-[#64707d]"
                    }`}
                  >
                    Rooms
                  </span>

                  {selectedRooms.length === 0 ? (
                    <div
                      className={`mt-3 rounded-[14px] p-4 text-[13px] leading-relaxed ${
                        isNight
                          ? "bg-[#090e18]/65 text-[#d5cfc2]/72"
                          : "bg-[#f5f1e9]/85 text-[#525b66]"
                      }`}
                    >
                      Choose a room and add it to your stay to see the running
                      total.
                    </div>
                  ) : (
                    <ul className="mt-3 space-y-2.5">
                      {selectedRooms.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-baseline justify-between gap-3 text-[13.5px]"
                        >
                          <span
                            className={
                              isNight ? "text-[#e9e4d8]/90" : "text-[#2c3b4c]"
                            }
                          >
                            {item.qty}× {item.name}
                          </span>
                          <span className="shrink-0 font-semibold tabular-nums">
                            {formatPeso(item.subtotal)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Running Total */}
                <div
                  className={`mt-5 flex items-baseline justify-between border-t pt-5 transition-colors duration-700 ${
                    isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                  }`}
                >
                  <div>
                    <span
                      className={`block text-[11px] font-semibold uppercase tracking-[0.16em] ${
                        isNight ? "text-[#d5cfc2]/70" : "text-[#525b66]"
                      }`}
                    >
                      Total
                    </span>
                    <span
                      className={`block text-[11.5px] ${
                        isNight ? "text-[#d5cfc2]/55" : "text-[#64707d]"
                      }`}
                    >
                      Includes taxes and fees
                    </span>
                  </div>
                  <span
                    className={`text-[24px] font-semibold tabular-nums tracking-[-0.015em] ${
                      isNight ? "text-[#ebd089]" : "text-[#122030]"
                    }`}
                  >
                    {formatPeso(totalAmount)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href="tel:+639174535311"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-all duration-200 ${
                      isNight
                        ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                        : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                    }`}
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call or text to reserve</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                      isNight
                        ? "border-white/[0.15] text-[#e9e4d8] hover:border-[#ebd089]/60 hover:text-[#ebd089]"
                        : "border-[#122030]/[0.14] text-[#2c3b4c] hover:border-[#122030]/40 hover:text-[#122030]"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Summary copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy booking summary</span>
                      </>
                    )}
                  </button>
                </div>

                <p
                  className={`mt-4 text-[11.5px] leading-relaxed transition-colors duration-700 ${
                    isNight ? "text-[#d5cfc2]/58" : "text-[#64707d]"
                  }`}
                >
                  Estimates are indicative and confirmed by the front desk. No
                  online payment needed. Call or text +63 917 453 5311.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer mode={mode} />
    </div>
  );
}
