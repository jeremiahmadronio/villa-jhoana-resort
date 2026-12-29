"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AirVent,
  ArrowRight,
  Bath,
  BedDouble,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  CigaretteOff,
  Coffee,
  Copy,
  Eye,
  Globe,
  Image as ImageIcon,
  Images,
  Layers,
  Minus,
  Plus,
  Refrigerator,
  ShowerHead,
  SoapDispenserDroplet,
  Sun,
  Tag,
  Tv,
  UserPlus,
  Users,
  Wifi,
  Wind,
  Wine,
  X,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { PENDING_BOOKING_KEY, type PendingBookingData } from "./BookingPage";

interface RoomOffer {
  id: string;
  name: string;
  price: number;
  guests: number;
  maxExtraGuests: number;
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
    maxExtraGuests: 2,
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
    promoNote:
      "Rainy Days Promo · ₱4,399 (4 pax w/ free breakfast) · ₱4,899 (8 pax w/ 1 free mattress)",
  },
  {
    id: "deluxe-a",
    name: "Deluxe A",
    price: 4099,
    guests: 4,
    maxExtraGuests: 2,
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
    promoNote:
      "Rainy Days Promo · ₱3,599 (4 pax w/ free breakfast) · ₱4,099 (8 pax w/ free mattress)",
  },
  {
    id: "family-room",
    name: "Family Room",
    price: 4899,
    guests: 6,
    maxExtraGuests: 2,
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
    promoNote:
      "Rainy Days Promo · ₱4,399 (6 pax w/ free breakfast) · ₱4,899 (10 pax w/ 1 free mattress)",
  },
  {
    id: "honeymoon-a",
    name: "Honeymoon Suite A",
    price: 3699,
    guests: 4,
    maxExtraGuests: 2,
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
    maxExtraGuests: 2,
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
    promoNote:
      "Rainy Days Promo · ₱2,799 (4 pax w/ free breakfast) · ₱3,299 (8 pax w/ 1 free mattress)",
  },
  {
    id: "honeymoon-b",
    name: "Honeymoon Suite B",
    price: 2799,
    guests: 2,
    maxExtraGuests: 1,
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
    promoNote:
      "Rainy Days Promo · ₱2,199 (2 pax w/ free breakfast) · ₱2,699 (6 pax w/ 1 free mattress)",
  },
  {
    id: "deluxe-c",
    name: "Deluxe C",
    price: 2399,
    guests: 2,
    maxExtraGuests: 1,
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
    promoNote:
      "Rainy Days Promo · ₱1,199 (2 pax w/ free breakfast) · ₱1,699 (6 pax w/ 1 free mattress)",
  },
];

function getAmenityIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes("bed")) return BedDouble;
  if (lower.includes("air")) return AirVent;
  if (lower.includes("hair dryer")) return Wind;
  if (lower.includes("jacuzzi") || lower.includes("bathtub")) return Bath;
  if (lower.includes("shower") || lower.includes("bathroom")) return ShowerHead;
  if (lower.includes("coffee") || lower.includes("tea")) return Coffee;
  if (lower.includes("wi-fi") || lower.includes("wifi")) return Wifi;
  if (lower.includes("tv") || lower.includes("cable")) return Tv;
  if (lower.includes("refrigerator")) return Refrigerator;
  if (lower.includes("mini bar")) return Wine;
  if (lower.includes("non-smoking")) return CigaretteOff;
  if (lower.includes("terrace") || lower.includes("patio")) return Sun;
  if (lower.includes("toiletries")) return SoapDispenserDroplet;
  if (lower.includes("linen")) return Layers;
  return Layers;
}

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

type CurrencyCode = "PHP" | "USD" | "EUR" | "GBP" | "SGD" | "AUD" | "JPY";

const CURRENCIES: Record<
  CurrencyCode,
  { symbol: string; rateFromPhp: number; decimals: number }
> = {
  PHP: { symbol: "₱", rateFromPhp: 1, decimals: 0 },
  USD: { symbol: "$", rateFromPhp: 0.0172, decimals: 2 },
  EUR: { symbol: "€", rateFromPhp: 0.0158, decimals: 2 },
  GBP: { symbol: "£", rateFromPhp: 0.0135, decimals: 2 },
  SGD: { symbol: "S$", rateFromPhp: 0.023, decimals: 2 },
  AUD: { symbol: "A$", rateFromPhp: 0.0265, decimals: 2 },
  JPY: { symbol: "¥", rateFromPhp: 2.65, decimals: 0 },
};

function formatCurrency(phpAmount: number, currency: CurrencyCode) {
  const cfg = CURRENCIES[currency];
  const converted = phpAmount * cfg.rateFromPhp;
  const formatted = converted.toLocaleString("en-US", {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  });
  return `${cfg.symbol}${formatted}`;
}

interface RatesPageProps {
  initialRoomId?: string;
}

function subscribeNoop() {
  return () => {};
}

let cachedClientToday: string | null = null;
function getClientTodayIso() {
  if (!cachedClientToday) {
    cachedClientToday = toDateInputValue(new Date());
  }
  return cachedClientToday;
}

function getServerTodayIso() {
  return "2026-12-30";
}

function addDaysIso(iso: string, days: number) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const next = new Date(y, m - 1, d + days);
  return toDateInputValue(next);
}

export function RatesPage({ initialRoomId }: RatesPageProps = {}) {
  const router = useRouter();
  const { mode } = useTheme();
  const isNight = mode === "night";

  const defaultCheckIn = useSyncExternalStore(
    subscribeNoop,
    getClientTodayIso,
    getServerTodayIso
  );
  const defaultCheckOut = useMemo(
    () => addDaysIso(defaultCheckIn, 1),
    [defaultCheckIn]
  );

  const [customCheckIn, setCustomCheckIn] = useState<string | null>(null);
  const [customCheckOut, setCustomCheckOut] = useState<string | null>(null);
  const checkIn = customCheckIn ?? defaultCheckIn;
  const checkOut = customCheckOut ?? defaultCheckOut;
  const [currency, setCurrency] = useState<CurrencyCode>("PHP");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [extraGuests, setExtraGuests] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);

  const formatPrice = (phpAmount: number) => formatCurrency(phpAmount, currency);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    setAppliedPromo(cleaned);
  };

  // Room Details Modal state (auto-opens when navigated via /rooms?room=<id>)
  const [detailRoom, setDetailRoom] = useState<RoomOffer | null>(() => {
    if (!initialRoomId) return null;
    return ROOMS.find((r) => r.id === initialRoomId) ?? null;
  });
  const [detailPhotoIndex, setDetailPhotoIndex] = useState(0);
  const [stayCartOpen, setStayCartOpen] = useState(false);

  useEffect(() => {
    if (!detailRoom) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [detailRoom]);

  // Lock background scroll & support Escape when Your Stay Cart modal is open
  useEffect(() => {
    if (!stayCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStayCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [stayCartOpen]);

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
    setCustomCheckIn(value);
    if (value >= checkOut) {
      setCustomCheckOut(addDaysIso(value, 1));
    }
  };

  const toggleRoom = (id: string) => {
    setSelectedIds((prev) => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
        setExtraGuests((eg) => {
          const copy = { ...eg };
          delete copy[id];
          return copy;
        });
      } else {
        next[id] = true;
      }
      return next;
    });
  };

  const updateExtraGuests = (room: RoomOffer, delta: number) => {
    setExtraGuests((prev) => {
      const current = prev[room.id] ?? 0;
      const nextVal = Math.max(0, Math.min(room.maxExtraGuests, current + delta));
      if (nextVal > 0 && !selectedIds[room.id]) {
        setSelectedIds((s) => ({ ...s, [room.id]: true }));
      }
      return { ...prev, [room.id]: nextVal };
    });
  };

  const selectedRooms = useMemo(
    () =>
      ROOMS.filter((r) => selectedIds[r.id]).map((r) => ({
        ...r,
        extra: extraGuests[r.id] ?? 0,
        subtotal: r.price * nights,
      })),
    [selectedIds, extraGuests, nights]
  );

  const totalAmount = useMemo(
    () => selectedRooms.reduce((sum, item) => sum + item.subtotal, 0),
    [selectedRooms]
  );

  const totalExtraGuests = useMemo(
    () => selectedRooms.reduce((sum, item) => sum + item.extra, 0),
    [selectedRooms]
  );

  const handleCopySummary = async () => {
    const lines = [
      "Villa Jhoana Resort — Booking Inquiry",
      `Check-in: ${formatShortDate(checkIn)} (from 2:00 PM)`,
      `Check-out: ${formatShortDate(checkOut)} (until 12:00 NN)`,
      `Duration: ${nights} ${nights === 1 ? "night" : "nights"}`,
      ...(appliedPromo ? [`Promo code: ${appliedPromo}`] : []),
      "",
      ...(selectedRooms.length > 0
        ? [
          "Selected Rooms:",
          ...selectedRooms.map((r) => {
            const extraNote =
              r.extra > 0
                ? ` + ${r.extra} extra ${r.extra === 1 ? "guest" : "guests"}`
                : "";
            return `- 1× ${r.name}${extraNote} (${formatPrice(r.price)}/night) = ${formatPrice(r.subtotal)}`;
          }),
          "",
          `Estimated Room Total: ${formatPrice(totalAmount)} (includes taxes & fees)`,
          ...(currency !== "PHP"
            ? [
              `PHP Equivalent: ${formatCurrency(totalAmount, "PHP")} (billed in PHP at the resort)`,
            ]
            : []),
          ...(totalExtraGuests > 0
            ? [
              `Note: Extra guest fees for ${totalExtraGuests} extra ${totalExtraGuests === 1 ? "person" : "persons"} will be confirmed by the front desk. Infants 0–1 yrs stay free.`,
            ]
            : []),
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

  const openStayCart = () => {
    setStayCartOpen(true);
  };

  const handleProceedToBooking = () => {
    if (selectedRooms.length === 0) return;
    const payload: PendingBookingData = {
      checkIn,
      checkOut,
      nights,
      currency,
      promoCode: appliedPromo || undefined,
      rooms: selectedRooms.map((r) => ({
        id: r.id,
        name: r.name,
        price: r.price,
        guests: r.guests,
        extra: r.extra,
        subtotal: r.subtotal,
      })),
      totalPhp: totalAmount,
    };
    try {
      window.localStorage.setItem(PENDING_BOOKING_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
    router.push("/book");
  };

  const cardSurface = isNight
    ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.05)]"
    : "border-[#122030]/[0.08] bg-white shadow-[0_16px_44px_-24px_rgba(18,32,48,0.12),0_2px_6px_rgba(18,32,48,0.03)]";

  const iconBadgeClass = isNight
    ? "border-white/[0.08] bg-white/[0.06] text-[#ebd089]"
    : "border-[#122030]/[0.06] bg-[#f4f1ea] text-[#122030]/80";

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-700 ${isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
        }`}
    >
      <Navbar />

      <main className="flex-1 pt-[76px]">
        {/* Compact Page Header */}
        <section
          className={`border-b transition-colors duration-700 ${isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
            }`}
        >
          <div className="mx-auto max-w-[1280px] px-5 pb-5 pt-6 sm:px-8 lg:px-10">
            <p
              className={`text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                }`}
            >
              Rooms &amp; Overnight Stays
            </p>
            <h1
              className={`font-serif mt-1 text-[clamp(1.65rem,6vw,2.15rem)] font-normal leading-[1.08] tracking-[-0.02em] transition-colors duration-700 sm:text-[clamp(1.95rem,2.9vw,2.6rem)] ${isNight ? "text-[#faf6ef]" : "text-[#122030]"
                }`}
            >
              Seven rooms. Pick your stay.
            </h1>
          </div>
        </section>

        {/* Main Full-Width Content (Smooth natural scroll — no sticky sidebar) */}
        <section
          className={`mx-auto max-w-[1280px] px-5 pt-6 sm:px-8 sm:pt-7 lg:px-10 ${selectedRooms.length > 0 ? "pb-32" : "pb-24"
            }`}
        >
          {/* Stay Dates, Promo Code & Display Currency Bar */}
          <div
            className={`rounded-[20px] border p-4 transition-all duration-700 sm:rounded-[22px] sm:p-6 ${cardSurface}`}
          >
            <div className="grid grid-cols-2 items-end gap-3 sm:gap-4 lg:grid-cols-[1fr_1fr_1.25fr_auto]">
              <div>
                <label
                  htmlFor="check-in-date"
                  className={`block text-[12px] font-semibold tracking-[0.01em] ${isNight ? "text-[#e9e4d8]/85" : "text-[#122030]"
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
                    className={`w-full rounded-full border px-4 py-2.5 text-[14px] tabular-nums transition-colors focus:outline-none ${isNight
                        ? "border-white/[0.14] bg-[#090e18] text-[#faf6ef] focus:border-[#ebd089] [color-scheme:dark]"
                        : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#122030] focus:border-[#122030]"
                      }`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="check-out-date"
                  className={`block text-[12px] font-semibold tracking-[0.01em] ${isNight ? "text-[#e9e4d8]/85" : "text-[#122030]"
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
                    onChange={(e) => setCustomCheckOut(e.target.value)}
                    className={`w-full rounded-full border px-4 py-2.5 text-[14px] tabular-nums transition-colors focus:outline-none ${isNight
                        ? "border-white/[0.14] bg-[#090e18] text-[#faf6ef] focus:border-[#ebd089] [color-scheme:dark]"
                        : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#122030] focus:border-[#122030]"
                      }`}
                  />
                </div>
              </div>

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="col-span-2 sm:col-span-1">
                <label
                  htmlFor="promo-code"
                  className={`block text-[12px] font-semibold tracking-[0.01em] ${isNight ? "text-[#e9e4d8]/85" : "text-[#122030]"
                    }`}
                >
                  Promo code
                </label>
                <div className="relative mt-2 flex items-center gap-2">
                  <div className="relative flex-1">
                    <Tag
                      className={`pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-55`}
                    />
                    <input
                      id="promo-code"
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Enter promo code"
                      className={`w-full rounded-full border py-2.5 pl-9 pr-3.5 text-[14px] transition-colors focus:outline-none ${isNight
                          ? "border-white/[0.14] bg-[#090e18] text-[#faf6ef] placeholder:text-[#d5cfc2]/40 focus:border-[#ebd089]"
                          : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#122030] placeholder:text-[#64707d]/70 focus:border-[#122030]"
                        }`}
                    />
                  </div>
                  <button
                    type="submit"
                    className={`h-[44px] shrink-0 cursor-pointer rounded-full px-4 text-[13px] font-semibold transition-colors ${isNight
                        ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                        : "bg-[#122030] text-[#faf8f4] hover:bg-[#1e354f]"
                      }`}
                  >
                    Apply
                  </button>
                </div>
              </form>

              {/* Display Currency */}
              <div className="col-span-2 sm:col-span-1">
                <label
                  htmlFor="display-currency"
                  className={`block text-[12px] font-semibold tracking-[0.01em] ${isNight ? "text-[#e9e4d8]/85" : "text-[#122030]"
                    }`}
                >
                  Display currency
                </label>
                <div className="relative mt-2">
                  <Globe className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-60" />
                  <select
                    id="display-currency"
                    value={currency}
                    onChange={(e) =>
                      setCurrency(e.target.value as CurrencyCode)
                    }
                    className={`h-[44px] w-full cursor-pointer appearance-none rounded-full border pl-9 pr-8 text-[14px] font-semibold transition-colors focus:outline-none ${isNight
                        ? "border-white/[0.14] bg-[#090e18] text-[#faf6ef] focus:border-[#ebd089]"
                        : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#122030] focus:border-[#122030]"
                      }`}
                  >
                    {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                      <option key={code} value={code}>
                        {code} ({CURRENCIES[code].symbol})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Stay Meta Strip: Nights Pill + Applied Promo + Info Note */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12.5px] font-semibold tabular-nums transition-colors duration-700 ${isNight
                      ? "bg-[#ebd089]/15 text-[#ebd089]"
                      : "bg-[#f1ece3] text-[#122030]"
                    }`}
                >
                  <Calendar className="h-3.5 w-3.5 opacity-80" />
                  <span>
                    {nights} {nights === 1 ? "night" : "nights"}
                  </span>
                </span>

                {appliedPromo && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold ${isNight
                        ? "border-[#ebd089]/40 bg-[#ebd089]/10 text-[#ebd089]"
                        : "border-[#9e1116]/25 bg-[#9e1116]/[0.06] text-[#9e1116]"
                      }`}
                  >
                    <Tag className="h-3 w-3" />
                    <span>Promo &ldquo;{appliedPromo}&rdquo; noted</span>
                    <button
                      type="button"
                      onClick={() => {
                        setAppliedPromo("");
                        setPromoInput("");
                      }}
                      aria-label="Clear promo code"
                      className="ml-0.5 cursor-pointer rounded-full p-0.5 hover:bg-black/10"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
              </div>

              <p
                className={`text-[12.5px] leading-relaxed transition-colors duration-700 ${isNight ? "text-[#d5cfc2]/70" : "text-[#5a6472]"
                  }`}
              >
                Check-in 2:00 PM · Check-out 12:00 NN · Infants 0–1 yrs stay
                free
                {currency !== "PHP"
                  ? " · Converted rates are indicative (billed in PHP)"
                  : " · Rates include taxes & fees"}
              </p>
            </div>
          </div>

          {/* 7 Spacious Room Cards */}
          <div className="mt-7 flex flex-col gap-6">
            {ROOMS.map((room) => {
              const isSelected = Boolean(selectedIds[room.id]);
              const extra = extraGuests[room.id] ?? 0;
              const coverImage = room.images[0];

              return (
                <article
                  key={room.id}
                  className={`grid grid-cols-1 overflow-hidden rounded-[24px] border transition-all duration-500 md:grid-cols-[310px_1fr] lg:grid-cols-[350px_1fr] ${isSelected
                      ? isNight
                        ? "border-[#ebd089]/45 bg-[#0e1627]/96 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.75)]"
                        : "border-[#9e1116]/35 bg-white shadow-[0_20px_50px_-24px_rgba(158,17,22,0.16)]"
                      : cardSurface
                    }`}
                >
                  {/* Room Photo (Clickable for Room Details Modal) */}
                  {coverImage ? (
                    <button
                      type="button"
                      onClick={() => openRoomDetails(room)}
                      aria-label={`View photos and details for ${room.name}`}
                      className="group relative min-h-[200px] w-full cursor-pointer overflow-hidden text-left focus:outline-none sm:min-h-[240px] md:min-h-full"
                    >
                      <Image
                        src={coverImage}
                        alt={`${room.name} at Villa Jhoana Resort`}
                        fill
                        sizes="(max-width: 768px) 100vw, 350px"
                        quality={90}
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      {room.images.length > 1 && (
                        <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[11.5px] font-semibold tabular-nums text-white backdrop-blur-md">
                          <Images className="h-3.5 w-3.5" />
                          <span>{room.images.length} photos</span>
                        </span>
                      )}
                    </button>
                  ) : (
                    <div
                      className={`relative flex min-h-[240px] w-full items-center justify-center overflow-hidden md:min-h-full ${isNight ? "bg-[#121c30]" : "bg-[#f1ece3]"
                        }`}
                    >
                      <ImageIcon
                        className={`h-7 w-7 stroke-[1.35] ${isNight ? "text-white/20" : "text-[#122030]/20"
                          }`}
                        aria-hidden="true"
                      />
                    </div>
                  )}

                  {/* Room Content */}
                  <div className="flex flex-col p-4 sm:p-7 lg:p-8">
                    {/* Title & Rate Header */}
                    <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-start sm:gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2
                            className={`font-serif text-[23px] font-normal leading-tight tracking-[-0.015em] transition-colors duration-700 sm:text-[30px] ${isNight ? "text-[#faf6ef]" : "text-[#122030]"
                              }`}
                          >
                            {room.name}
                          </h2>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-medium sm:text-[11px] ${isNight
                                ? "bg-white/[0.07] text-[#d5cfc2]/80"
                                : "bg-[#f4f1ea] text-[#525b66]"
                              }`}
                          >
                            1 room unit
                          </span>
                        </div>

                        <p
                          className={`mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] font-medium transition-colors duration-700 sm:mt-1.5 sm:text-[13px] ${isNight ? "text-[#d5cfc2]/72" : "text-[#5a6472]"
                            }`}
                        >
                          <span>Up to {room.guests} guests</span>
                          <span aria-hidden="true">·</span>
                          <span>{room.beds}</span>
                          <span aria-hidden="true">·</span>
                          <span>Non-refundable</span>
                        </p>
                      </div>

                      <div className="flex items-baseline gap-2 sm:block sm:shrink-0 sm:text-right">
                        <span
                          className={`block text-[22px] font-semibold leading-none tabular-nums tracking-[-0.015em] transition-colors duration-700 sm:text-[28px] ${isNight ? "text-[#ebd089]" : "text-[#122030]"
                            }`}
                        >
                          {formatPrice(room.price)}
                        </span>
                        <span
                          className={`block text-[11.5px] transition-colors duration-700 sm:mt-1.5 sm:text-[12px] ${isNight ? "text-[#d5cfc2]/65" : "text-[#5a6472]"
                            }`}
                        >
                          / night · {room.guests} adults
                        </span>
                      </div>
                    </div>

                    {room.promoNote && (
                      <p
                        className={`mt-2 text-[12px] font-medium leading-snug transition-colors duration-700 sm:mt-2.5 sm:text-[12.5px] ${isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                          }`}
                      >
                        {room.promoNote}
                      </p>
                    )}

                    {/* Readable Description */}
                    <p
                      className={`mt-2.5 text-[13.5px] leading-[1.6] transition-colors duration-700 sm:mt-3.5 sm:text-[14.5px] sm:leading-[1.7] ${isNight ? "text-[#e3ded3]/85" : "text-[#3f4a59]"
                        }`}
                    >
                      {room.description}
                    </p>

                    {/* Amenities with Soft Circular Icon Badges (2-col on mobile, 3-col on lg) */}
                    <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 sm:mt-5 sm:gap-x-6 sm:gap-y-2.5 lg:grid-cols-3">
                      {room.amenities.slice(0, 6).map((amenity) => {
                        const Icon = getAmenityIcon(amenity);
                        return (
                          <li
                            key={amenity}
                            className={`flex items-center gap-2 text-[12px] leading-snug transition-colors duration-700 sm:gap-2.5 sm:text-[13.5px] ${isNight ? "text-[#e9e4d8]/88" : "text-[#243242]"
                              }`}
                          >
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border sm:h-7 sm:w-7 ${iconBadgeClass}`}
                              aria-hidden="true"
                            >
                              <Icon className="h-3 w-3 stroke-[1.75] sm:h-3.5 sm:w-3.5" />
                            </span>
                            <span>{amenity}</span>
                          </li>
                        );
                      })}
                    </ul>

                    {/* Action Bar: Compact 2-row on mobile (zero wasted space), 1-row on sm+ */}
                    <div
                      className={`mt-5 flex flex-col gap-2.5 border-t pt-4 transition-colors duration-700 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:pt-5 ${isNight
                          ? "border-white/[0.08]"
                          : "border-[#122030]/[0.08]"
                        }`}
                    >
                      {/* Extra Guests Stepper (full-width clean bar on mobile, compact pill on sm+) */}
                      <div
                        className={`flex items-center justify-between gap-2 rounded-full border px-3.5 py-2 text-[13px] transition-colors sm:order-1 sm:inline-flex sm:py-1.5 ${extra > 0
                            ? isNight
                              ? "border-[#ebd089]/45 bg-[#ebd089]/10 text-[#ebd089]"
                              : "border-[#9e1116]/30 bg-[#9e1116]/[0.05] text-[#9e1116]"
                            : isNight
                              ? "border-white/[0.14] bg-[#090e18]/70 text-[#e3ded3]/85"
                              : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#2c3b4c]"
                          }`}
                      >
                        <span className="inline-flex items-center gap-2 font-medium">
                          <UserPlus className="h-3.5 w-3.5 shrink-0 opacity-80" />
                          <span>Extra guests</span>
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateExtraGuests(room, -1)}
                            disabled={extra === 0}
                            aria-label={`Remove extra guest for ${room.name}`}
                            className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${isNight
                                ? "bg-white/10 hover:bg-white/20"
                                : "bg-[#122030]/[0.08] hover:bg-[#122030]/[0.16]"
                              }`}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[18px] text-center text-[13px] font-semibold tabular-nums">
                            {extra}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateExtraGuests(room, 1)}
                            disabled={extra >= room.maxExtraGuests}
                            aria-label={`Add extra guest for ${room.name}`}
                            className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${isNight
                                ? "bg-white/10 hover:bg-white/20"
                                : "bg-[#122030]/[0.08] hover:bg-[#122030]/[0.16]"
                              }`}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      {/* Primary Add Room + View Details (50/50 side-by-side on mobile) */}
                      <div className="grid grid-cols-2 gap-2 sm:order-2 sm:flex sm:items-center sm:gap-2.5">
                        {isSelected && (
                          <span
                            className={`hidden text-[14px] font-semibold tabular-nums sm:inline ${isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }`}
                          >
                            {formatPrice(room.price * nights)}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => openRoomDetails(room)}
                          className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-200 sm:px-4 sm:py-2 ${isNight
                              ? "border-white/[0.18] bg-white/[0.04] text-[#faf6ef] hover:border-[#ebd089] hover:bg-[#ebd089]/10 hover:text-[#ebd089]"
                              : "border-[#122030]/[0.18] bg-[#faf8f4] text-[#122030] hover:border-[#122030] hover:bg-[#122030] hover:text-[#faf8f4]"
                            }`}
                        >
                          <Eye className="h-3.5 w-3.5 shrink-0" />
                          <span>Room details</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleRoom(room.id)}
                          aria-pressed={isSelected}
                          className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-[13.5px] ${isSelected
                              ? isNight
                                ? "bg-[#ebd089] text-[#0c1626]"
                                : "bg-[#9e1116] text-white"
                              : isNight
                                ? "bg-[#faf6ef] text-[#0c1626] hover:bg-[#ebd089]"
                                : "bg-[#122030] text-[#faf8f4] hover:bg-[#1e354f]"
                            }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-4 w-4 shrink-0 stroke-[2.25]" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4 shrink-0 stroke-[2.25]" />
                              <span>Add room</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Non-Sticky Booking Summary Section (at the end of the room list) */}
          <div
            id="stay-summary"
            className={`mt-10 scroll-mt-24 rounded-[24px] border p-6 transition-all duration-700 sm:p-8 ${cardSurface}`}
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left: Stay Details & Selected Rooms */}
              <div className="lg:col-span-7">
                <p
                  className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] ${isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                    }`}
                >
                  Booking Estimate
                </p>
                <h2
                  className={`font-serif mt-1 text-[28px] font-normal tracking-[-0.015em] ${isNight ? "text-[#faf6ef]" : "text-[#122030]"
                    }`}
                >
                  Your stay summary
                </h2>

                {/* Date Summary Strip */}
                <div
                  className={`mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-[16px] p-4 ${isNight ? "bg-[#090e18]/80" : "bg-[#f5f1e9]"
                    }`}
                >
                  <div>
                    <span
                      className={`block text-[10.5px] font-semibold uppercase tracking-[0.14em] ${isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                        }`}
                    >
                      Check-in
                    </span>
                    <span className="mt-0.5 block text-[15px] font-semibold">
                      {formatShortDate(checkIn)}
                    </span>
                    <span
                      className={`block text-[12px] ${isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                        }`}
                    >
                      from 2:00 PM
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1 px-2">
                    <ArrowRight
                      className={`h-4 w-4 ${isNight ? "text-[#ebd089]/70" : "text-[#9e1116]/70"
                        }`}
                    />
                    <span className="text-[11.5px] font-semibold tabular-nums opacity-75">
                      {nights} {nights === 1 ? "night" : "nights"}
                    </span>
                  </div>

                  <div className="text-right">
                    <span
                      className={`block text-[10.5px] font-semibold uppercase tracking-[0.14em] ${isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                        }`}
                    >
                      Check-out
                    </span>
                    <span className="mt-0.5 block text-[15px] font-semibold">
                      {formatShortDate(checkOut)}
                    </span>
                    <span
                      className={`block text-[12px] ${isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                        }`}
                    >
                      until 12:00 NN
                    </span>
                  </div>
                </div>

                {/* Selected Rooms Breakdown */}
                <div className="mt-5">
                  {selectedRooms.length === 0 ? (
                    <div
                      className={`rounded-[16px] p-4 text-[14px] leading-relaxed ${isNight
                          ? "bg-[#090e18]/65 text-[#d5cfc2]/75"
                          : "bg-[#f5f1e9]/85 text-[#525b66]"
                        }`}
                    >
                      No rooms selected yet. Click{" "}
                      <strong className="font-semibold">Add room</strong> on any
                      room above to build your stay estimate.
                    </div>
                  ) : (
                    <ul className="divide-y divide-current/10">
                      {selectedRooms.map((item) => (
                        <li
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-3 py-3 text-[14.5px]"
                        >
                          <div>
                            <span className="font-semibold">
                              1× {item.name}
                            </span>
                            <span
                              className={`ml-2 text-[13px] ${isNight ? "text-[#d5cfc2]/65" : "text-[#5a6472]"
                                }`}
                            >
                              ({item.guests} guests included
                              {item.extra > 0
                                ? ` + ${item.extra} extra ${item.extra === 1 ? "guest" : "guests"}`
                                : ""}
                              )
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-semibold tabular-nums">
                              {formatPrice(item.subtotal)}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleRoom(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className={`cursor-pointer rounded-full p-1 transition-colors ${isNight
                                  ? "text-[#d5cfc2]/60 hover:bg-white/10 hover:text-white"
                                  : "text-[#64707d] hover:bg-[#122030]/[0.08] hover:text-[#122030]"
                                }`}
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Right: Total & Direct Reserve Actions */}
              <div
                className={`flex flex-col justify-between rounded-[20px] p-6 lg:col-span-5 ${isNight ? "bg-[#090e18]/75" : "bg-[#faf8f4]"
                  }`}
              >
                <div>
                  <span
                    className={`block text-[11px] font-semibold uppercase tracking-[0.16em] ${isNight ? "text-[#d5cfc2]/70" : "text-[#525b66]"
                      }`}
                  >
                    Estimated Room Total
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span
                      className={`text-[32px] font-semibold leading-none tabular-nums tracking-[-0.02em] ${isNight ? "text-[#ebd089]" : "text-[#122030]"
                        }`}
                    >
                      {formatPrice(totalAmount)}
                    </span>
                    <span
                      className={`text-[12.5px] ${isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                        }`}
                    >
                      incl. taxes &amp; fees
                    </span>
                  </div>

                  {totalExtraGuests > 0 && (
                    <p
                      className={`mt-2.5 text-[12.5px] leading-relaxed ${isNight ? "text-[#ebd089]/90" : "text-[#9e1116]"
                        }`}
                    >
                      + {totalExtraGuests} extra{" "}
                      {totalExtraGuests === 1 ? "guest" : "guests"} selected
                      (extra guest charge confirmed by front desk).
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    disabled={selectedRooms.length === 0}
                    onClick={handleProceedToBooking}
                    className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-45 ${isNight
                        ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                        : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                      }`}
                  >
                    <span>Book now</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-[13.5px] font-semibold transition-all duration-200 ${isNight
                        ? "border-white/[0.16] text-[#e9e4d8] hover:border-[#ebd089]/60 hover:text-[#ebd089]"
                        : "border-[#122030]/[0.16] bg-white text-[#122030] hover:border-[#122030]"
                      }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Summary copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy booking summary</span>
                      </>
                    )}
                  </button>
                </div>

                <p
                  className={`mt-4 text-[12px] leading-relaxed ${isNight ? "text-[#d5cfc2]/60" : "text-[#5a6472]"
                    }`}
                >
                  No online payment needed. Front desk confirms final total at{" "}
                  <strong className="font-semibold">+63 917 453 5311</strong>.
                  Infants 0–1 yrs stay free.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer mode={mode} />

      {/* Sleek Floating Bottom Stay Bar (Compact 2-row card on mobile, sleek pill on sm+) */}
      {selectedRooms.length > 0 && !detailRoom && !stayCartOpen && (
        <div className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[820px] sm:inset-x-4 sm:bottom-4">
          <div
            className={`flex flex-col gap-2.5 rounded-[20px] border px-4 py-3 shadow-2xl backdrop-blur-xl transition-colors sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-5 ${isNight
                ? "border-[#ebd089]/30 bg-[#0c1424]/96 text-[#faf6ef]"
                : "border-[#122030]/[0.12] bg-[#122030]/96 text-[#faf8f4]"
              }`}
          >
            <div className="flex items-center justify-between gap-2 text-[13px] sm:justify-start sm:gap-3 sm:text-[13.5px]">
              <span className="font-semibold">
                {selectedRooms.length}{" "}
                {selectedRooms.length === 1 ? "room" : "rooms"}
                {totalExtraGuests > 0 ? ` · +${totalExtraGuests} extra` : ""}
                <span className="ml-1.5 font-normal opacity-80">
                  · {nights} {nights === 1 ? "night" : "nights"}
                </span>
              </span>
              <span
                className={`text-[16px] font-semibold tabular-nums ${isNight ? "text-[#ebd089]" : "text-[#f5d996]"
                  }`}
              >
                {formatPrice(totalAmount)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
              <button
                type="button"
                onClick={openStayCart}
                className="cursor-pointer rounded-full border border-white/20 px-4 py-2 text-center text-[12.5px] font-semibold text-white transition-colors hover:bg-white/10 sm:py-1.5"
              >
                View cart
              </button>
              <button
                type="button"
                onClick={handleProceedToBooking}
                className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors sm:py-1.5 ${isNight
                    ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                    : "bg-[#faf8f4] text-[#122030] hover:bg-white"
                  }`}
              >
                <span>Book now</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Your Stay Cart Bottom-Sheet Modal (Mobile sheet / Desktop centered card) */}
      {stayCartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Your stay cart"
          onClick={() => setStayCartOpen(false)}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#060a12]/70 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`flex max-h-[86vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[26px] border shadow-2xl transition-colors sm:rounded-[26px] ${isNight
                ? "border-white/[0.12] bg-[#0e1627] text-[#f8f4ec]"
                : "border-[#122030]/[0.1] bg-white text-[#122030]"
              }`}
          >
            {/* Mobile Drag Handle */}
            <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
              <span
                className={`h-1 w-10 rounded-full ${isNight ? "bg-white/20" : "bg-[#122030]/15"
                  }`}
              />
            </div>

            {/* Sheet Header */}
            <div
              className={`flex items-center justify-between border-b px-5 py-4 sm:px-6 ${isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border ${iconBadgeClass}`}
                  aria-hidden="true"
                >
                  <BedDouble className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-serif text-[21px] font-normal leading-tight">
                    Your Stay Cart
                  </h3>
                  <p
                    className={`text-[12px] ${isNight ? "text-[#d5cfc2]/70" : "text-[#5a6472]"
                      }`}
                  >
                    {selectedRooms.length}{" "}
                    {selectedRooms.length === 1 ? "room" : "rooms"} · {nights}{" "}
                    {nights === 1 ? "night" : "nights"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStayCartOpen(false)}
                aria-label="Close stay cart"
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${isNight
                    ? "bg-white/[0.06] text-[#e9e4d8] hover:bg-white/15"
                    : "bg-[#f4f1ea] text-[#122030] hover:bg-[#e8e2d7]"
                  }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Sheet Body */}
            <div className="overscroll-contain overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
                {/* Dates Row */}
                <div
                  className={`grid grid-cols-2 gap-4 rounded-[16px] p-4 ${isNight ? "bg-[#090e18]/80" : "bg-[#faf8f4]"
                    }`}
                >
                  <div>
                    <span
                      className={`block text-[11px] font-semibold uppercase tracking-[0.12em] ${isNight ? "text-[#d5cfc2]/65" : "text-[#5a6472]"
                        }`}
                    >
                      Check-in
                    </span>
                    <span className="mt-0.5 block text-[14px] font-semibold">
                      {formatShortDate(checkIn)}
                    </span>
                    <span className="text-[11.5px] opacity-65">from 2:00 PM</span>
                  </div>
                  <div>
                    <span
                      className={`block text-[11px] font-semibold uppercase tracking-[0.12em] ${isNight ? "text-[#d5cfc2]/65" : "text-[#5a6472]"
                        }`}
                    >
                      Check-out
                    </span>
                    <span className="mt-0.5 block text-[14px] font-semibold">
                      {formatShortDate(checkOut)}
                    </span>
                    <span className="text-[11.5px] opacity-65">until 12:00 NN</span>
                  </div>
                </div>

                {/* Cart Rooms List */}
                {selectedRooms.length === 0 ? (
                  <p
                    className={`py-8 text-center text-[14px] ${isNight ? "text-[#d5cfc2]/70" : "text-[#5a6472]"
                      }`}
                  >
                    Your stay cart is empty. Add a room to continue.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-current/10">
                    {selectedRooms.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-3.5"
                      >
                        <div className="flex items-center gap-3">
                          {item.images[0] && (
                            <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-[10px]">
                              <Image
                                src={item.images[0]}
                                alt={item.name}
                                fill
                                sizes="56px"
                                className="object-cover"
                              />
                            </div>
                          )}
                          <div>
                            <p className="text-[14.5px] font-semibold leading-snug">
                              1 × {item.name}
                            </p>
                            <p
                              className={`text-[12px] ${isNight ? "text-[#d5cfc2]/70" : "text-[#5a6472]"
                                }`}
                            >
                              {item.guests} adults
                              {item.extra > 0
                                ? ` + ${item.extra} extra ${item.extra === 1 ? "guest" : "guests"}`
                                : ""}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="text-[14.5px] font-semibold tabular-nums">
                            {formatPrice(item.subtotal)}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleRoom(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className={`cursor-pointer rounded-full p-1 transition-colors ${isNight
                                ? "text-[#d5cfc2]/60 hover:bg-white/10 hover:text-white"
                                : "text-[#64707d] hover:bg-[#122030]/[0.08] hover:text-[#122030]"
                              }`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Total Strip */}
                <div
                  className={`mt-4 flex items-baseline justify-between border-t pt-4 ${isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                    }`}
                >
                  <div>
                    <span className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] opacity-75">
                      Estimated Total
                    </span>
                    <span className="text-[11.5px] opacity-65">
                      Includes taxes &amp; fees
                    </span>
                  </div>
                  <span
                    className={`text-[24px] font-semibold tabular-nums ${isNight ? "text-[#ebd089]" : "text-[#122030]"
                      }`}
                  >
                    {formatPrice(totalAmount)}
                  </span>
                </div>
              </div>

              {/* Sheet Pinned 2-Button Footer */}
              <div
                className={`grid grid-cols-2 gap-2.5 border-t px-5 py-4 sm:px-6 ${isNight
                    ? "border-white/[0.08] bg-[#0a101d]"
                    : "border-[#122030]/[0.08] bg-[#faf8f4]"
                  }`}
              >
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-colors ${isNight
                      ? "border-white/[0.16] text-[#e9e4d8] hover:bg-white/10"
                      : "border-[#122030]/[0.16] bg-white text-[#122030] hover:border-[#122030]"
                    }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy summary</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={selectedRooms.length === 0}
                  onClick={() => {
                    setStayCartOpen(false);
                    handleProceedToBooking();
                  }}
                  className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${isNight
                      ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                      : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                    }`}
                >
                  <span>Book now</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
      )}

          {/* Wide, Breathable Room Details Modal */}
          {detailRoom && (() => {
            const isDetailSelected = Boolean(selectedIds[detailRoom.id]);
            const detailExtra = extraGuests[detailRoom.id] ?? 0;

            return (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`${detailRoom.name} details`}
                onClick={() => setDetailRoom(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060a12]/80 p-3 backdrop-blur-md sm:p-6"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`flex max-h-[92vh] w-[95vw] max-w-6xl flex-col overflow-hidden rounded-[26px] border shadow-2xl transition-colors duration-300 ${isNight
                      ? "border-white/[0.12] bg-[#0e1627] text-[#f8f4ec]"
                      : "border-[#122030]/[0.1] bg-white text-[#122030]"
                    }`}
                >
                  {/* Modal Top Bar */}
                  <div
                    className={`flex shrink-0 items-center justify-between border-b px-6 py-4 sm:px-8 ${isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                          }`}
                      >
                        Room Details
                      </span>
                      <span className="opacity-30">·</span>
                      <span className="text-[13px] font-medium opacity-75">
                        {detailRoom.name}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDetailRoom(null)}
                      aria-label="Close room details"
                      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors ${isNight
                          ? "text-[#e9e4d8] hover:bg-white/10"
                          : "text-[#122030] hover:bg-[#122030]/[0.06]"
                        }`}
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Modal Scrollable Body */}
                  <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                      {/* Left: Large Photo Carousel + Thumbnails */}
                      <div className="lg:col-span-7">
                        {detailRoom.images.length > 0 ? (
                          <>
                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px]">
                              <Image
                                src={detailRoom.images[detailPhotoIndex]}
                                alt={`${detailRoom.name} photo ${detailPhotoIndex + 1}`}
                                fill
                                sizes="(max-width: 1024px) 94vw, 660px"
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
                                    className="absolute left-3.5 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70"
                                  >
                                    <ChevronLeft className="h-5 w-5" />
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
                                    className="absolute right-3.5 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70"
                                  >
                                    <ChevronRight className="h-5 w-5" />
                                  </button>

                                  <span className="absolute bottom-3.5 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3.5 py-1 text-[12px] font-medium tabular-nums text-white backdrop-blur-md">
                                    {detailPhotoIndex + 1} /{" "}
                                    {detailRoom.images.length}
                                  </span>
                                </>
                              )}
                            </div>

                            {detailRoom.images.length > 1 && (
                              <div className="mt-3.5 grid grid-cols-5 gap-2.5 sm:grid-cols-6">
                                {detailRoom.images.map((src, idx) => (
                                  <button
                                    key={src}
                                    type="button"
                                    onClick={() => setDetailPhotoIndex(idx)}
                                    aria-label={`Show photo ${idx + 1}`}
                                    className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-[10px] transition-all ${idx === detailPhotoIndex
                                        ? isNight
                                          ? "ring-2 ring-[#ebd089]"
                                          : "ring-2 ring-[#122030]"
                                        : "opacity-55 hover:opacity-100"
                                      }`}
                                  >
                                    <Image
                                      src={src}
                                      alt=""
                                      fill
                                      sizes="110px"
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
                            className={`flex aspect-[16/10] w-full items-center justify-center rounded-[20px] ${isNight ? "bg-[#121c30]" : "bg-[#f1ece3]"
                              }`}
                          >
                            <ImageIcon
                              className={`h-8 w-8 stroke-[1.35] ${isNight ? "text-white/20" : "text-[#122030]/20"
                                }`}
                            />
                          </div>
                        )}
                      </div>

                      {/* Right: Room Info, Circular-Badge Amenities, Extra Guests */}
                      <div className="flex flex-col lg:col-span-5">
                        <h3
                          className={`font-serif text-[32px] font-normal leading-tight ${isNight ? "text-[#faf6ef]" : "text-[#122030]"
                            }`}
                        >
                          {detailRoom.name}
                        </h3>

                        <div
                          className={`mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[14px] font-medium ${isNight ? "text-[#d5cfc2]/80" : "text-[#4e5866]"
                            }`}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <BedDouble className="h-4 w-4 opacity-75" />
                            {detailRoom.beds}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-4 w-4 opacity-75" />
                            Up to {detailRoom.guests} adults
                          </span>
                        </div>

                        {detailRoom.promoNote && (
                          <p
                            className={`mt-3 text-[13px] font-semibold ${isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }`}
                          >
                            {detailRoom.promoNote}
                          </p>
                        )}

                        <p
                          className={`mt-4 text-[14.5px] leading-[1.75] ${isNight ? "text-[#e3ded3]/88" : "text-[#3f4a59]"
                            }`}
                        >
                          {detailRoom.fullDetails}
                        </p>

                        {/* Amenities with Soft Circular Icons */}
                        <div
                          className={`mt-6 border-t pt-5 ${isNight
                              ? "border-white/[0.08]"
                              : "border-[#122030]/[0.08]"
                            }`}
                        >
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-70">
                            Room Amenities
                          </p>
                          <ul className="mt-3.5 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                            {detailRoom.amenities.map((item) => {
                              const Icon = getAmenityIcon(item);
                              return (
                                <li
                                  key={item}
                                  className={`flex items-center gap-2.5 text-[13.5px] leading-snug ${isNight
                                      ? "text-[#e9e4d8]/90"
                                      : "text-[#243242]"
                                    }`}
                                >
                                  <span
                                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${iconBadgeClass}`}
                                    aria-hidden="true"
                                  >
                                    <Icon className="h-3.5 w-3.5 stroke-[1.75]" />
                                  </span>
                                  <span>{item}</span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Extra Guests Control inside Modal */}
                        <div
                          className={`mt-6 rounded-[16px] border p-4 ${isNight
                              ? "border-white/[0.08] bg-[#090e18]/75"
                              : "border-[#122030]/[0.08] bg-[#faf8f4]"
                            }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <span className="flex items-center gap-1.5 text-[13.5px] font-semibold">
                                <UserPlus className="h-4 w-4 opacity-75" />
                                Extra guests (up to {detailRoom.maxExtraGuests})
                              </span>
                              <span
                                className={`mt-0.5 block text-[12px] ${isNight ? "text-[#d5cfc2]/65" : "text-[#5a6472]"
                                  }`}
                              >
                                Infants 0–1 yrs stay free using existing bedding
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateExtraGuests(detailRoom, -1)}
                                disabled={detailExtra === 0}
                                aria-label="Decrease extra guests"
                                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${isNight
                                    ? "border-white/15 bg-white/5 hover:bg-white/15"
                                    : "border-[#122030]/15 bg-white hover:bg-[#122030]/[0.06]"
                                  }`}
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[20px] text-center text-[14px] font-semibold tabular-nums">
                                {detailExtra}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateExtraGuests(detailRoom, 1)}
                                disabled={detailExtra >= detailRoom.maxExtraGuests}
                                aria-label="Increase extra guests"
                                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${isNight
                                    ? "border-white/15 bg-white/5 hover:bg-white/15"
                                    : "border-[#122030]/15 bg-white hover:bg-[#122030]/[0.06]"
                                  }`}
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Modal Pinned Footer */}
                  <div
                    className={`flex shrink-0 flex-wrap items-center justify-between gap-4 border-t px-6 py-4 sm:px-8 ${isNight
                        ? "border-white/[0.08] bg-[#0a101d]"
                        : "border-[#122030]/[0.08] bg-[#faf8f4]"
                      }`}
                  >
                    <div>
                      <span
                        className={`block text-[24px] font-semibold leading-none tabular-nums ${isNight ? "text-[#ebd089]" : "text-[#122030]"
                          }`}
                      >
                        {formatPrice(detailRoom.price)}
                      </span>
                      <span className="mt-1 block text-[12px] opacity-70">
                        per night · {detailRoom.guests} guests · includes taxes
                        &amp; fees
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => toggleRoom(detailRoom.id)}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all ${isDetailSelected
                            ? isNight
                              ? "bg-[#ebd089] text-[#0c1626]"
                              : "bg-[#9e1116] text-white"
                            : isNight
                              ? "bg-[#faf6ef] text-[#0c1626] hover:bg-[#ebd089]"
                              : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                          }`}
                      >
                        {isDetailSelected ? (
                          <>
                            <Check className="h-4 w-4 stroke-[2.25]" />
                            <span>Added to stay</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4 stroke-[2.25]" />
                            <span>Add room</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setDetailRoom(null)}
                        className={`cursor-pointer rounded-full border px-5 py-2.5 text-[13.5px] font-semibold transition-colors ${isNight
                            ? "border-white/[0.16] text-[#e9e4d8] hover:bg-white/10"
                            : "border-[#122030]/[0.16] bg-white text-[#122030] hover:bg-[#122030]/[0.05]"
                          }`}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      );
}
