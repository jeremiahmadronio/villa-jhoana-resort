"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Image as ImageIcon,
  Images,
  Phone,
  Plus,
  X,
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
  fullDetails: string;
  amenities: string[];
  images: string[];
  promoNote?: string;
}

const ROOMS: RoomOffer[] = [
  {
    id: "presidential-suite",
    name: "Presidential Suite",
    price: 4899,
    guests: 4,
    beds: "2 queen beds",
    description:
      "The finest suite in the villa: signature royal gold-carved bed, sitting area, coffee-and-tea station, and spa Jacuzzi bath.",
    fullDetails:
      "The finest suite in Villa Jhoana Resort featuring our signature ornate gold-carved royal bed, second queen bed, gold vanity console, woven lounge chair, coffee-and-tea station, mini refrigerator, cable flat-screen TV, spacious spa bathroom with raised Jacuzzi tub and hydro-massage shower panel, hair dryer, and free Wi-Fi.",
    amenities: [
      "2 queen beds",
      "Air conditioning",
      "Private Jacuzzi tub & hydro shower",
      "Hair dryer",
      "Coffee & tea facilities",
      "Free Wi-Fi in room",
    ],
    images: [
      "/images/room-presidential.jpeg",
      "/images/rooms/presidential-2.jpeg",
      "/images/rooms/presidential-3.jpeg",
      "/images/rooms/presidential-4.jpeg",
      "/images/rooms/presidential-bath-1.jpeg",
      "/images/rooms/presidential-bath-2.jpeg",
      "/images/rooms/presidential-bath-3.jpeg",
      "/images/rooms/presidential-bath-4.jpeg",
      "/images/rooms/presidential-bath-5.jpeg",
    ],
    promoNote: "Rainy Days Promo · ₱4,399 (with breakfast for 4)",
  },
  {
    id: "deluxe-a",
    name: "Deluxe A",
    price: 4099,
    guests: 4,
    beds: "2 queen beds",
    description:
      "Two queen beds with warm cream walls, golden drapes, coffered ceiling, mini bar, and coffee-and-tea facilities.",
    fullDetails:
      "The Deluxe A room features two queen beds and other room amenities like cable plasma flat screen television, mini refrigerator, towels, toiletries, coffee, bottled water, candies, air conditioning, shower area, hot & cold water, wifi connection. Room is good for four but can accommodate two more persons.",
    amenities: [
      "2 queen beds",
      "Air conditioning",
      "Bathroom with shower",
      "Coffee/tea making facilities",
      "Mini bar",
      "TV – cable/satellite",
      "Linen provided",
      "Non-smoking rooms available",
    ],
    images: [
      "/images/rooms/deluxe-a-gold-4.jpeg",
      "/images/rooms/deluxe-a-gold-1.jpeg",
      "/images/rooms/deluxe-a-gold-2.jpeg",
      "/images/rooms/deluxe-a-gold-3.jpeg",
    ],
  },
  {
    id: "family-room",
    name: "Family Room",
    price: 4899,
    guests: 6,
    beds: "3 queen beds",
    description:
      "Built for big groups with three queen beds, high coffered ceiling, private bathtub bathroom, and terrace access.",
    fullDetails:
      "The Family room is perfect for big groups as it features three queen beds. Other amenities include cable plasma flat screen television, mini ref, towels, toiletries, coffee, bottled water, candies, air conditioning, bathtub, hot & cold water & wifi connection. Good for 6 adults; up to 2 extra guests with additional charges (infants 0–1 yrs stay free).",
    amenities: [
      "3 queen beds",
      "Air conditioning",
      "Bathroom with bathtub & shower",
      "Coffee/tea making facilities",
      "Hair dryer",
      "Mini bar & refrigerator",
      "TV – cable/satellite",
      "Terrace/patio",
      "Linen & toiletries provided",
      "Free Wi-Fi in room",
    ],
    images: [
      "/images/rooms/family-1.jpeg",
      "/images/rooms/family-2.jpeg",
      "/images/rooms/family-3.jpeg",
      "/images/rooms/family-4.jpeg",
      "/images/rooms/family-5.jpeg",
      "/images/rooms/family-6.jpeg",
      "/images/rooms/family-7.jpeg",
    ],
    promoNote: "Rainy Days Promo · ₱4,399 (with breakfast for 6)",
  },
  {
    id: "honeymoon-a",
    name: "Honeymoon Suite A",
    price: 3699,
    guests: 4,
    beds: "2 queen beds",
    description:
      "Two queen beds with warm rose-berry walls, cable plasma flat-screen TV, mini refrigerator, and a private bathtub.",
    fullDetails:
      "The Honeymoon Suite A features two queen beds, cable plasma flat screen television, mini refrigerator, air conditioning, bathtub, hot & cold water and wifi connection. The rate is good for four persons but the room can accommodate two additional persons.",
    amenities: [
      "2 queen beds",
      "Air conditioning",
      "Bathroom with bathtub & shower",
      "TV – cable/satellite",
      "Mini refrigerator",
      "Linen provided",
      "Non-smoking rooms available",
      "Free Wi-Fi in room",
    ],
    images: [
      "/images/rooms/deluxe-a-1.jpeg",
      "/images/rooms/deluxe-a-2.jpeg",
      "/images/rooms/deluxe-a-4.jpeg",
      "/images/rooms/deluxe-a-3.jpeg",
      "/images/rooms/presidential-5.jpeg",
      "/images/rooms/presidential-6.jpeg",
    ],
  },
  {
    id: "deluxe-b",
    name: "Deluxe B",
    price: 3499,
    guests: 4,
    beds: "2 queen beds",
    description:
      "Two queen beds with purple accent walls, cable plasma flat-screen TV, mini refrigerator, and room for up to six guests.",
    fullDetails:
      "The Deluxe B room features two queen beds and other room amenities like cable plasma flat screen television, mini refrigerator, towels, toiletries, coffee, bottled water, candies, air conditioning, shower area, hot & cold water, and Wi-Fi connection. Room is good for four but can accommodate two more persons.",
    amenities: [
      "2 queen beds",
      "Air conditioning",
      "Bathroom with shower",
      "Cable flat-screen TV",
      "Mini refrigerator",
      "Linen & toiletries provided",
      "Free Wi-Fi in room",
    ],
    images: [
      "/images/rooms/deluxe-b-1.jpeg",
      "/images/rooms/deluxe-b-2.jpeg",
      "/images/rooms/deluxe-b-3.jpeg",
      "/images/rooms/deluxe-b-4.jpeg",
      "/images/rooms/deluxe-b-5.jpeg",
    ],
  },
  {
    id: "honeymoon-b",
    name: "Honeymoon Suite B",
    price: 2799,
    guests: 2,
    beds: "1 queen bed",
    description:
      "A bright, intimate suite for two with a queen bed, warm bedside lighting, mini refrigerator, and a private bathtub.",
    fullDetails:
      "Designed for couples, Honeymoon Suite B features a queen bed, cable flat-screen television, mini refrigerator, coffee-and-tea kettle, towels, toiletries, air conditioning, private bathroom with bathtub and shower, hot & cold water, and free Wi-Fi.",
    amenities: [
      "1 queen bed",
      "Air conditioning",
      "Bathroom with bathtub & shower",
      "Cable flat-screen TV",
      "Mini refrigerator",
      "Coffee & tea facilities",
      "Free Wi-Fi in room",
    ],
    images: [
      "/images/rooms/honeymoon-b-1.jpeg",
      "/images/rooms/honeymoon-b-2.jpeg",
      "/images/rooms/honeymoon-b-3.jpeg",
      "/images/rooms/honeymoon-b-4.jpeg",
      "/images/rooms/honeymoon-b-5.jpeg",
    ],
    promoNote: "Rainy Days Promo · ₱2,199",
  },
  {
    id: "deluxe-c",
    name: "Deluxe C",
    price: 2399,
    guests: 2,
    beds: "1 queen bed",
    description:
      "A bright, comfortable room for two with a queen bed, lounge sofa, mini refrigerator, and cable flat-screen TV.",
    fullDetails:
      "The Deluxe C room features a queen bed, leather lounge sofa, cable flat-screen television, mini refrigerator, coffee-and-tea kettle, bottled water, towels, toiletries, air conditioning, private shower bathroom with hot & cold water, and free Wi-Fi.",
    amenities: [
      "1 queen bed",
      "Air conditioning",
      "Bathroom with shower",
      "Cable flat-screen TV",
      "Mini refrigerator",
      "Free Wi-Fi in room",
    ],
    images: [
      "/images/rooms/deluxe-c-1.jpeg",
      "/images/rooms/deluxe-c-2.jpeg",
      "/images/rooms/deluxe-c-3.jpeg",
      "/images/rooms/deluxe-c-4.jpeg",
      "/images/rooms/deluxe-c-5.jpeg",
      "/images/rooms/deluxe-c-6.jpeg",
      "/images/rooms/deluxe-c-7.jpeg",
    ],
    promoNote: "Rainy Days Promo · ₱1,199",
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

  // Room Details Modal state
  const [detailRoom, setDetailRoom] = useState<RoomOffer | null>(null);
  const [detailPhotoIndex, setDetailPhotoIndex] = useState(0);

  useEffect(() => {
    if (!detailRoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailRoom(null);
      if (e.key === "ArrowRight" && detailRoom.images.length > 1) {
        setDetailPhotoIndex((prev) => (prev + 1) % detailRoom.images.length);
      }
      if (e.key === "ArrowLeft" && detailRoom.images.length > 1) {
        setDetailPhotoIndex(
          (prev) =>
            (prev - 1 + detailRoom.images.length) % detailRoom.images.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailRoom]);

  const openRoomDetails = (room: RoomOffer) => {
    setDetailRoom(room);
    setDetailPhotoIndex(0);
  };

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

  const toggleRoom = (id: string) => {
    setCounts((prev) => {
      const updated = { ...prev };
      if (updated[id]) {
        delete updated[id];
      } else {
        updated[id] = 1;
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
        {/* Compact Page Header */}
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
                  Rooms &amp; Rates
                </p>
                <h1
                  className={`font-serif mt-1.5 text-[clamp(1.9rem,3vw,2.75rem)] font-normal leading-[1.08] tracking-[-0.02em] transition-colors duration-700 ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  Seven rooms. Pick your stay.
                </h1>
              </div>

              <p
                className={`max-w-[340px] text-[13.5px] leading-[1.6] transition-colors duration-700 lg:text-right ${
                  isNight ? "text-[#d5cfc2]/75" : "text-[#525b66]"
                }`}
              >
                Select your dates and add rooms below to build an instant
                estimate — no online payment needed.
              </p>
            </div>
          </div>
        </section>

        {/* Main Estimator Grid */}
        <section className="mx-auto max-w-[1280px] px-5 pb-24 pt-6 sm:px-8 sm:pt-7 lg:px-10 lg:pb-28">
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
                const coverImage = room.images[0];
                return (
                  <article
                    key={room.id}
                    className={`grid grid-cols-1 overflow-hidden rounded-[24px] border transition-all duration-500 md:grid-cols-[260px_1fr] lg:grid-cols-[275px_1fr] ${cardSurface}`}
                  >
                    {/* Room Photo (Clickable for Multi-Photo Room Details Modal) */}
                    {coverImage ? (
                      <button
                        type="button"
                        onClick={() => openRoomDetails(room)}
                        aria-label={`View photos and details for ${room.name}`}
                        className="group relative min-h-[220px] w-full cursor-pointer overflow-hidden text-left focus:outline-none md:min-h-full"
                      >
                        <Image
                          src={coverImage}
                          alt={`${room.name} at Villa Jhoana Resort`}
                          fill
                          sizes="(max-width: 768px) 100vw, 275px"
                          quality={90}
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        {room.images.length > 1 && (
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-white backdrop-blur-md">
                            <Images className="h-3 w-3" />
                            <span>{room.images.length}</span>
                          </span>
                        )}
                      </button>
                    ) : (
                      <div
                        className={`relative flex min-h-[220px] w-full items-center justify-center overflow-hidden md:min-h-full ${
                          isNight ? "bg-[#121c30]" : "bg-[#f1ece3]"
                        }`}
                      >
                        <ImageIcon
                          className={`h-7 w-7 stroke-[1.35] ${
                            isNight ? "text-white/20" : "text-[#122030]/20"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    )}

                    {/* Room Details */}
                    <div className="flex flex-col p-6 sm:p-7">
                      {/* Title & Rate Header */}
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
                        {room.amenities.slice(0, 6).map((amenity) => (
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

                      {/* 1-Unit Room Selection Toggle + View Room Details Footer */}
                      <div
                        className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4 transition-colors duration-700 ${
                          isNight
                            ? "border-white/[0.08]"
                            : "border-[#122030]/[0.08]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleRoom(room.id)}
                          aria-pressed={qty > 0}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 ${
                            qty > 0
                              ? isNight
                                ? "bg-[#ebd089] text-[#0c1626]"
                                : "bg-[#9e1116] text-white"
                              : isNight
                                ? "border border-white/[0.16] bg-[#090e18] text-[#faf6ef] hover:border-[#ebd089] hover:text-[#ebd089]"
                                : "border border-[#122030]/[0.16] bg-[#faf8f4] text-[#122030] hover:border-[#122030] hover:bg-[#122030] hover:text-[#faf8f4]"
                          }`}
                        >
                          {qty > 0 ? (
                            <>
                              <Check className="h-3.5 w-3.5 stroke-[2.25]" />
                              <span>Added to stay</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5 stroke-[2.25]" />
                              <span>Add room</span>
                            </>
                          )}
                        </button>

                        <div className="flex items-center gap-4">
                          {qty > 0 && (
                            <span
                              className={`text-[13.5px] font-semibold tabular-nums ${
                                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }`}
                            >
                              {formatPeso(room.price * nights)}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => openRoomDetails(room)}
                            className={`cursor-pointer text-[13px] font-semibold transition-colors duration-200 ${
                              isNight
                                ? "text-[#ebd089]/90 hover:text-[#fae6b1]"
                                : "text-[#122030] hover:text-[#9e1116]"
                            }`}
                          >
                            Room details
                          </button>
                        </div>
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

      {/* Room Details Modal with Multi-Photo Carousel */}
      {detailRoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${detailRoom.name} details`}
          onClick={() => setDetailRoom(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060a12]/80 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[24px] border p-6 shadow-2xl transition-colors duration-300 sm:p-8 ${
              isNight
                ? "border-white/[0.12] bg-[#0e1627] text-[#f8f4ec]"
                : "border-[#122030]/[0.1] bg-white text-[#122030]"
            }`}
          >
            {/* Modal Header */}
            <div
              className={`flex items-center justify-between border-b pb-4 ${
                isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
              }`}
            >
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                  isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                }`}
              >
                Room Details
              </span>
              <button
                type="button"
                onClick={() => setDetailRoom(null)}
                aria-label="Close room details"
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors ${
                  isNight
                    ? "text-[#e9e4d8] hover:bg-white/10"
                    : "text-[#122030] hover:bg-[#122030]/[0.06]"
                }`}
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-12">
              {/* Left: Photo Carousel + Thumbnails */}
              <div className="lg:col-span-7">
                {detailRoom.images.length > 0 ? (
                  <>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px]">
                      <Image
                        src={detailRoom.images[detailPhotoIndex]}
                        alt={`${detailRoom.name} photo ${detailPhotoIndex + 1}`}
                        fill
                        sizes="(max-width: 1024px) 92vw, 520px"
                        quality={92}
                        className="object-cover"
                      />

                      {detailRoom.images.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setDetailPhotoIndex(
                                (detailPhotoIndex -
                                  1 +
                                  detailRoom.images.length) %
                                  detailRoom.images.length
                              )
                            }
                            aria-label="Previous room photo"
                            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-black/65"
                          >
                            <ChevronLeft className="h-4.5 w-4.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setDetailPhotoIndex(
                                (detailPhotoIndex + 1) %
                                  detailRoom.images.length
                              )
                            }
                            aria-label="Next room photo"
                            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-black/65"
                          >
                            <ChevronRight className="h-4.5 w-4.5" />
                          </button>

                          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1 text-[11.5px] font-medium tabular-nums text-white backdrop-blur-md">
                            {detailPhotoIndex + 1} / {detailRoom.images.length}
                          </span>
                        </>
                      )}
                    </div>

                    {detailRoom.images.length > 1 && (
                      <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
                        {detailRoom.images.map((src, idx) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => setDetailPhotoIndex(idx)}
                            aria-label={`Show photo ${idx + 1}`}
                            className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-[10px] transition-all ${
                              idx === detailPhotoIndex
                                ? isNight
                                  ? "ring-2 ring-[#ebd089]"
                                  : "ring-2 ring-[#122030]"
                                : "opacity-60 hover:opacity-100"
                            }`}
                          >
                            <Image
                              src={src}
                              alt=""
                              fill
                              sizes="90px"
                              quality={75}
                              className="object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div
                    className={`flex aspect-[4/3] w-full items-center justify-center rounded-[18px] ${
                      isNight ? "bg-[#121c30]" : "bg-[#f1ece3]"
                    }`}
                  >
                    <ImageIcon
                      className={`h-8 w-8 stroke-[1.35] ${
                        isNight ? "text-white/20" : "text-[#122030]/20"
                      }`}
                    />
                  </div>
                )}
              </div>

              {/* Right: Full Room Description & Amenities */}
              <div className="flex flex-col lg:col-span-5">
                <h3
                  className={`font-serif text-[28px] font-normal leading-tight ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  {detailRoom.name}
                </h3>

                <div
                  className={`mt-2 flex items-center gap-2 text-[13.5px] font-medium ${
                    isNight ? "text-[#d5cfc2]/75" : "text-[#525b66]"
                  }`}
                >
                  <BedDouble className="h-4 w-4 opacity-75" />
                  <span>
                    {detailRoom.beds} &nbsp;·&nbsp; Up to {detailRoom.guests}{" "}
                    guests
                  </span>
                </div>

                <p
                  className={`mt-4 text-[14px] leading-[1.7] ${
                    isNight ? "text-[#d5cfc2]/85" : "text-[#4e5866]"
                  }`}
                >
                  {detailRoom.fullDetails}
                </p>

                <div
                  className={`mt-6 border-t pt-5 ${
                    isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-70">
                    Amenities
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {detailRoom.amenities.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-[13.5px]"
                      >
                        <Check
                          className={`h-3.5 w-3.5 shrink-0 stroke-[2] ${
                            isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                  <div>
                    <span
                      className={`block text-[22px] font-semibold leading-none tabular-nums ${
                        isNight ? "text-[#ebd089]" : "text-[#122030]"
                      }`}
                    >
                      {formatPeso(detailRoom.price)}
                    </span>
                    <span className="mt-1 block text-[11.5px] opacity-65">
                      per night · includes taxes &amp; fees
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDetailRoom(null)}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors ${
                      isNight
                        ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                        : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                    }`}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
