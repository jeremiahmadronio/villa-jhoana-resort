"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Info,
  Pencil,
  Phone,
  Tag,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export const PENDING_BOOKING_KEY = "villa-jhoana-pending-booking-v1";
const COMPLETED_BOOKINGS_KEY = "villa-jhoana-booking-requests-v1";
const BOOKING_EVENT = "villa-jhoana-booking-updated";

export interface PendingBookingRoom {
  id: string;
  name: string;
  price: number;
  guests: number;
  extra: number;
  subtotal: number;
}

export interface PendingBookingData {
  checkIn: string;
  checkOut: string;
  nights: number;
  currency: string;
  promoCode?: string;
  rooms: PendingBookingRoom[];
  totalPhp: number;
}

function subscribeBooking(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(BOOKING_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(BOOKING_EVENT, cb);
  };
}

function getBookingSnapshot() {
  try {
    return window.localStorage.getItem(PENDING_BOOKING_KEY) ?? "";
  } catch {
    return "";
  }
}

function getServerBookingSnapshot() {
  return "";
}

function formatShortDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatPeso(amount: number) {
  return `₱${amount.toLocaleString("en-PH")}`;
}

const COUNTRY_OPTIONS = [
  { name: "Philippines", code: "PH", dial: "+63" },
  { name: "United States", code: "US", dial: "+1" },
  { name: "Canada", code: "CA", dial: "+1" },
  { name: "Australia", code: "AU", dial: "+61" },
  { name: "Singapore", code: "SG", dial: "+65" },
  { name: "Japan", code: "JP", dial: "+81" },
  { name: "United Kingdom", code: "UK", dial: "+44" },
  { name: "United Arab Emirates", code: "AE", dial: "+971" },
];

const STEPS = [
  { num: 1, label: "Confirmation & Extras" },
  { num: 2, label: "Guest Details" },
  { num: 3, label: "Request & Policies" },
] as const;

export function BookingPage() {
  const { mode } = useTheme();
  const isNight = mode === "night";

  const rawBooking = useSyncExternalStore(
    subscribeBooking,
    getBookingSnapshot,
    getServerBookingSnapshot
  );

  const booking = useMemo<PendingBookingData | null>(() => {
    if (!rawBooking) return null;
    try {
      const parsed = JSON.parse(rawBooking) as PendingBookingData;
      return parsed && Array.isArray(parsed.rooms) && parsed.rooms.length > 0
        ? parsed
        : null;
    } catch {
      return null;
    }
  }, [rawBooking]);

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 2: Guest Details
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [dialCode, setDialCode] = useState("+63");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Philippines");
  const [comments, setComments] = useState("");
  const [formError, setFormError] = useState("");

  const fullPhone = phone.trim() ? `${dialCode} ${phone.trim()}` : "";

  const handleCountryChange = (nextCountry: string) => {
    setCountry(nextCountry);
    const match = COUNTRY_OPTIONS.find((c) => c.name === nextCountry);
    if (match) setDialCode(match.dial);
  };

  // Step 3: Policy agreement & submission
  const [agreedPolicies, setAgreedPolicies] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  const totalIncludedGuests = useMemo(
    () => (booking ? booking.rooms.reduce((s, r) => s + r.guests, 0) : 0),
    [booking]
  );

  const totalExtraGuests = useMemo(
    () => (booking ? booking.rooms.reduce((s, r) => s + r.extra, 0) : 0),
    [booking]
  );

  const emailMismatch =
    confirmEmail.trim().length > 0 &&
    email.trim().toLowerCase() !== confirmEmail.trim().toLowerCase();

  const emailMatched =
    confirmEmail.trim().length > 0 &&
    email.trim().length > 0 &&
    email.trim().toLowerCase() === confirmEmail.trim().toLowerCase();

  const handleNextFromGuestDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim()) {
      setFormError("Please complete all required guest fields.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (email.trim().toLowerCase() !== confirmEmail.trim().toLowerCase()) {
      setFormError("Email addresses do not match.");
      return;
    }
    if (phone.length !== 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setFormError("");
    setStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitRequest = () => {
    if (!booking || !agreedPolicies) return;
    const ref = `VJR-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    try {
      const existingRaw = window.localStorage.getItem(COMPLETED_BOOKINGS_KEY);
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const record = {
        referenceCode: ref,
        createdAt: new Date().toISOString(),
        guest: {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phone: fullPhone,
          country,
          comments: comments.trim(),
        },
        booking,
      };
      window.localStorage.setItem(
        COMPLETED_BOOKINGS_KEY,
        JSON.stringify([record, ...(Array.isArray(existing) ? existing : [])])
      );
    } catch {
      // Ignore storage quota errors
    }

    setReferenceCode(ref);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyConfirmation = async () => {
    if (!booking || !referenceCode) return;
    const lines = [
      `Villa Jhoana Resort — Booking Request (${referenceCode})`,
      `Guest: ${firstName.trim()} ${lastName.trim()} (${fullPhone})`,
      `Check-in: ${formatShortDate(booking.checkIn)} (from 2:00 PM)`,
      `Check-out: ${formatShortDate(booking.checkOut)} (until 12:00 NN)`,
      ...booking.rooms.map(
        (r) =>
          `- 1× ${r.name}${r.extra > 0 ? ` (+${r.extra} extra)` : ""}: ${formatPeso(r.subtotal)}`
      ),
      `Total: ${formatPeso(booking.totalPhp)} (incl. taxes & fees)`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2400);
    } catch {
      setCopiedRef(false);
    }
  };

  const cardSurface = isNight
    ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.05)]"
    : "border-[#122030]/[0.08] bg-white shadow-[0_16px_44px_-24px_rgba(18,32,48,0.11),0_2px_6px_rgba(18,32,48,0.03)]";

  const inputClass = isNight
    ? "w-full rounded-full border border-white/[0.2] bg-[#090e18] px-4 py-2.5 text-[14.5px] text-[#faf6ef] placeholder:text-[#d5cfc2]/55 focus:border-[#ebd089] focus:outline-none transition-colors"
    : "w-full rounded-full border border-[#122030]/[0.2] bg-[#faf8f4] px-4 py-2.5 text-[14.5px] text-[#122030] placeholder:text-[#5a6675] focus:border-[#122030] focus:outline-none transition-colors";

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-700 ${
        isNight ? "bg-[#090e18] text-[#f8f4ec]" : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      <Navbar />

      <main className="flex-1 pt-[76px]">
        {/* Header & Responsive Progress Stepper */}
        <section
          className={`border-b transition-colors duration-700 ${
            isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
          }`}
        >
          <div className="mx-auto max-w-[1280px] px-4 py-4 sm:px-8 sm:pb-5 sm:pt-6 lg:px-10">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className={booking && !referenceCode ? "hidden sm:block" : ""}>
                <p
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                    isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                  }`}
                >
                  Reservation Request
                </p>
                <h1
                  className={`font-serif mt-1 text-[clamp(1.65rem,5vw,2.4rem)] font-normal leading-tight tracking-[-0.02em] ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  {referenceCode ? "Request received." : "Complete your stay."}
                </h1>
              </div>

              {/* Compact Mobile 1-Row Progress Bar */}
              {booking && !referenceCode && (
                <div className="sm:hidden">
                  <div className="flex items-center justify-between text-[12.5px] font-semibold">
                    <span
                      className={isNight ? "text-[#ebd089]" : "text-[#9e1116]"}
                    >
                      Step {step} of 3
                    </span>
                    <span>{STEPS[step - 1].label}</span>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {STEPS.map((item) => (
                      <span
                        key={item.num}
                        className={`h-1.5 rounded-full transition-colors ${
                          step >= item.num
                            ? isNight
                              ? "bg-[#ebd089]"
                              : "bg-[#122030]"
                            : isNight
                              ? "bg-white/15"
                              : "bg-[#122030]/12"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Full 3-Step Horizontal Stepper (sm+) */}
              {booking && !referenceCode && (
                <ol className="hidden flex-wrap items-center gap-5 sm:flex">
                  {STEPS.map((item, idx) => {
                    const isCompleted = step > item.num;
                    const isCurrent = step === item.num;
                    return (
                      <li
                        key={item.num}
                        className="flex items-center gap-2.5 text-[12.5px] font-semibold"
                      >
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] tabular-nums transition-colors ${
                            isCompleted || isCurrent
                              ? isNight
                                ? "bg-[#ebd089] text-[#0c1626]"
                                : "bg-[#122030] text-[#faf8f4]"
                              : isNight
                                ? "border border-white/30 text-[#d5cfc2]"
                                : "border border-[#122030]/30 text-[#475363]"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          ) : (
                            item.num
                          )}
                        </span>
                        <span
                          className={
                            isCurrent || isCompleted
                              ? isNight
                                ? "text-[#faf6ef]"
                                : "text-[#122030]"
                              : isNight
                                ? "text-[#c8c2b5]"
                                : "text-[#4a5565]"
                          }
                        >
                          {item.label}
                        </span>
                        {idx < STEPS.length - 1 && (
                          <span
                            className={`hidden h-px w-8 sm:inline-block ${
                              isCompleted
                                ? isNight
                                  ? "bg-[#ebd089]/60"
                                  : "bg-[#122030]/40"
                                : isNight
                                  ? "bg-white/15"
                                  : "bg-[#122030]/15"
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          </div>
        </section>

        {/* Main Body */}
        <section className="mx-auto max-w-[1280px] px-5 pb-24 pt-7 sm:px-8 lg:px-10">
          {!booking ? (
            /* Empty state if user visits /book with no rooms selected */
            <div
              className={`mx-auto max-w-xl rounded-[24px] border p-8 text-center ${cardSurface}`}
            >
              <div
                className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${
                  isNight
                    ? "bg-white/[0.06] text-[#ebd089]"
                    : "bg-[#f4f1ea] text-[#122030]"
                }`}
              >
                <BedDouble className="h-5 w-5" />
              </div>
              <h2 className="font-serif mt-4 text-[26px] font-normal">
                No room selected yet
              </h2>
              <p
                className={`mt-2 text-[14px] leading-relaxed ${
                  isNight ? "text-[#d5cfc2]/75" : "text-[#5a6472]"
                }`}
              >
                Choose your dates and pick one or more rooms first to start your
                reservation request.
              </p>
              <Link
                href="/rooms"
                className={`mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold transition-colors ${
                  isNight
                    ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                    : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                }`}
              >
                <span>Browse rooms</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : referenceCode ? (
            /* Completed Request Confirmation Screen */
            <div
              className={`mx-auto max-w-2xl rounded-[24px] border p-7 sm:p-10 ${cardSurface}`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full ${
                  isNight
                    ? "bg-[#ebd089]/15 text-[#ebd089]"
                    : "bg-[#9e1116]/10 text-[#9e1116]"
                }`}
              >
                <CheckCircle2 className="h-6 w-6" />
              </div>

              <p
                className={`mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                  isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                }`}
              >
                Reference · {referenceCode}
              </p>
              <h2 className="font-serif mt-1 text-[30px] font-normal leading-tight">
                Thank you, {firstName}. Your booking request is in.
              </h2>
              <p
                className={`mt-2.5 text-[14.5px] leading-relaxed ${
                  isNight ? "text-[#d5cfc2]/80" : "text-[#4e5866]"
                }`}
              >
                Our front desk will verify room availability for your dates and
                confirm with you within 24 hours via{" "}
                <strong className="font-semibold">{fullPhone}</strong> or{" "}
                <strong className="font-semibold">{email}</strong>.
              </p>

              <div
                className={`mt-6 rounded-[18px] p-5 text-[14px] ${
                  isNight ? "bg-[#090e18]/80" : "bg-[#faf8f4]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-semibold">
                  <span>
                    {formatShortDate(booking.checkIn)} →{" "}
                    {formatShortDate(booking.checkOut)}
                  </span>
                  <span className="tabular-nums">
                    {booking.nights}{" "}
                    {booking.nights === 1 ? "night" : "nights"}
                  </span>
                </div>
                <ul className="divide-y divide-current/10 border-t border-current/10 pt-2">
                  {booking.rooms.map((room) => (
                    <li
                      key={room.id}
                      className="flex items-center justify-between py-2.5"
                    >
                      <span>
                        1× {room.name}
                        {room.extra > 0 ? ` (+${room.extra} extra)` : ""}
                      </span>
                      <span className="font-semibold tabular-nums">
                        {formatPeso(room.subtotal)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex items-baseline justify-between border-t border-current/10 pt-3">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em] opacity-70">
                    Total (incl. taxes &amp; fees)
                  </span>
                  <span
                    className={`text-[22px] font-semibold tabular-nums ${
                      isNight ? "text-[#ebd089]" : "text-[#122030]"
                    }`}
                  >
                    {formatPeso(booking.totalPhp)}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyConfirmation}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors ${
                    isNight
                      ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                      : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                  }`}
                >
                  {copiedRef ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy confirmation</span>
                    </>
                  )}
                </button>

                <a
                  href="tel:+639174535311"
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[13.5px] font-semibold transition-colors ${
                    isNight
                      ? "border-white/[0.16] text-[#faf6ef] hover:border-[#ebd089]"
                      : "border-[#122030]/[0.16] text-[#122030] hover:border-[#122030]"
                  }`}
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call front desk</span>
                </a>

                <Link
                  href="/"
                  className="ml-auto text-[13.5px] font-semibold opacity-75 hover:opacity-100"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          ) : (
            /* Active 3-Step Grid (8 cols main + 4 cols Booking Summary) */
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
              {/* Left 8 Columns: Active Step */}
              <div className="lg:col-span-8">
                {/* STEP 1: CONFIRMATION & EXTRAS */}
                {step === 1 && (
                  <div className="flex flex-col gap-5">
                    <div className={`rounded-[24px] border p-6 sm:p-7 ${cardSurface}`}>
                      <div className="flex items-center justify-between gap-4">
                        <h2 className="font-serif text-[25px] font-normal">
                          Selected Room{booking.rooms.length > 1 ? "s" : ""}
                        </h2>
                        <Link
                          href="/rooms"
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                            isNight
                              ? "border-white/[0.15] text-[#ebd089] hover:border-[#ebd089]"
                              : "border-[#122030]/[0.15] text-[#122030] hover:border-[#122030]"
                          }`}
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit rooms</span>
                        </Link>
                      </div>

                      <div className="mt-5 space-y-3.5">
                        {booking.rooms.map((room) => (
                          <div
                            key={room.id}
                            className={`flex flex-wrap items-center justify-between gap-4 rounded-[18px] p-5 ${
                              isNight ? "bg-[#090e18]/75" : "bg-[#faf8f4]"
                            }`}
                          >
                            <div>
                              <h3 className="text-[17px] font-semibold">
                                1 × {room.name}
                              </h3>
                              <p
                                className={`mt-1 text-[13.5px] ${
                                  isNight
                                    ? "text-[#e3ded3]"
                                    : "text-[#384657]"
                                }`}
                              >
                                Non-refundable · 1 room, {booking.nights}{" "}
                                {booking.nights === 1 ? "night" : "nights"},{" "}
                                {room.guests} adults included
                                {room.extra > 0
                                  ? ` + ${room.extra} extra ${room.extra === 1 ? "guest" : "guests"}`
                                  : ""}
                              </p>
                            </div>

                            <div className="text-right">
                              <span
                                className={`block text-[21px] font-semibold tabular-nums ${
                                  isNight ? "text-[#ebd089]" : "text-[#122030]"
                                }`}
                              >
                                {formatPeso(room.subtotal)}
                              </span>
                              <span
                                className={`text-[12px] font-medium ${
                                  isNight
                                    ? "text-[#d5cfc2]"
                                    : "text-[#475363]"
                                }`}
                              >
                                {formatPeso(room.price)} / night
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <Link
                        href="/rooms"
                        className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[13.5px] font-semibold transition-colors ${
                          isNight
                            ? "border-white/[0.16] text-[#faf6ef] hover:bg-white/5"
                            : "border-[#122030]/[0.16] bg-white text-[#122030] hover:border-[#122030]"
                        }`}
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Back</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setStep(2);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold transition-colors sm:flex-none sm:min-w-[240px] ${
                          isNight
                            ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                            : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                        }`}
                      >
                        <span>Next: Guest Details</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: GUEST DETAILS */}
                {step === 2 && (
                  <form
                    onSubmit={handleNextFromGuestDetails}
                    className="flex flex-col gap-4 sm:gap-5"
                  >
                    <div className={`rounded-[22px] border p-5 sm:rounded-[24px] sm:p-8 ${cardSurface}`}>
                      <h2 className="font-serif text-[23px] font-normal sm:text-[25px]">
                        Guest Details
                      </h2>

                      <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-4">
                        <div>
                          <label
                            htmlFor="bk-first"
                            className="mb-1.5 block text-[12.5px] font-semibold sm:text-[13px]"
                          >
                            First name{" "}
                            <span
                              className={
                                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }
                            >
                              *
                            </span>
                          </label>
                          <input
                            id="bk-first"
                            type="text"
                            required
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="First name"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="bk-last"
                            className="mb-1.5 block text-[12.5px] font-semibold sm:text-[13px]"
                          >
                            Last name{" "}
                            <span
                              className={
                                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }
                            >
                              *
                            </span>
                          </label>
                          <input
                            id="bk-last"
                            type="text"
                            required
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Last name"
                            className={inputClass}
                          />
                        </div>

                        <div className="col-span-2 sm:col-span-1">
                          <label
                            htmlFor="bk-email"
                            className="mb-1.5 block text-[12.5px] font-semibold sm:text-[13px]"
                          >
                            Email{" "}
                            <span
                              className={
                                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }
                            >
                              *
                            </span>
                          </label>
                          <input
                            id="bk-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@email.com"
                            className={inputClass}
                          />
                        </div>

                        <div className="col-span-2 sm:col-span-1">
                          <label
                            htmlFor="bk-confirm-email"
                            className="mb-1.5 block text-[12.5px] font-semibold sm:text-[13px]"
                          >
                            Retype email{" "}
                            <span
                              className={
                                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }
                            >
                              *
                            </span>
                          </label>
                          <input
                            id="bk-confirm-email"
                            type="email"
                            required
                            aria-invalid={emailMismatch}
                            value={confirmEmail}
                            onChange={(e) => {
                              setConfirmEmail(e.target.value);
                              if (formError) setFormError("");
                            }}
                            placeholder="Confirm email"
                            className={`${inputClass} ${
                              emailMismatch
                                ? isNight
                                  ? "!border-[#f87171] focus:!border-[#f87171]"
                                  : "!border-[#9e1116] focus:!border-[#9e1116]"
                                : ""
                            }`}
                          />
                          {emailMismatch && (
                            <p
                              role="alert"
                              className={`mt-1.5 text-[12px] font-semibold ${
                                isNight ? "text-[#fca5a5]" : "text-[#9e1116]"
                              }`}
                            >
                              Email addresses do not match.
                            </p>
                          )}
                          {emailMatched && (
                            <p
                              className={`mt-1.5 inline-flex items-center gap-1 text-[12px] font-semibold ${
                                isNight ? "text-[#86efac]" : "text-[#15803d]"
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>Emails match</span>
                            </p>
                          )}
                        </div>

                        <div className="col-span-2 sm:col-span-1">
                          <label
                            htmlFor="bk-phone"
                            className="mb-1.5 block text-[12.5px] font-semibold sm:text-[13px]"
                          >
                            Contact phone{" "}
                            <span
                              className={
                                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }
                            >
                              *
                            </span>
                          </label>
                          <div
                            className={`flex items-center overflow-hidden rounded-full border transition-colors focus-within:outline-none ${
                              isNight
                                ? "border-white/[0.2] bg-[#090e18] focus-within:border-[#ebd089]"
                                : "border-[#122030]/[0.2] bg-[#faf8f4] focus-within:border-[#122030]"
                            }`}
                          >
                            <select
                              aria-label="Country dial code"
                              value={dialCode}
                              onChange={(e) => setDialCode(e.target.value)}
                              className={`h-full shrink-0 cursor-pointer border-r bg-transparent py-2.5 pl-3.5 pr-2 text-[13.5px] font-semibold tabular-nums focus:outline-none ${
                                isNight
                                  ? "border-white/[0.14] text-[#ebd089]"
                                  : "border-[#122030]/[0.14] text-[#122030]"
                              }`}
                            >
                              {COUNTRY_OPTIONS.map((c) => (
                                <option
                                  key={`${c.code}-${c.dial}`}
                                  value={c.dial}
                                  className={
                                    isNight
                                      ? "bg-[#0e1627] text-[#faf6ef]"
                                      : "bg-white text-[#122030]"
                                  }
                                >
                                  {c.code} {c.dial}
                                </option>
                              ))}
                            </select>
                            <input
                              id="bk-phone"
                              type="tel"
                              inputMode="numeric"
                              maxLength={10}
                              required
                              value={phone}
                              onChange={(e) => {
                                const digits = e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 10);
                                setPhone(digits);
                                if (formError) setFormError("");
                              }}
                              placeholder="9174535311"
                              className={`w-full bg-transparent px-3.5 py-2.5 text-[14.5px] tabular-nums focus:outline-none ${
                                isNight
                                  ? "text-[#faf6ef] placeholder:text-[#d5cfc2]/55"
                                  : "text-[#122030] placeholder:text-[#5a6675]"
                              }`}
                            />
                          </div>
                          {phone.length > 0 && phone.length < 10 && (
                            <p
                              className={`mt-1 text-[11.5px] font-medium ${
                                isNight ? "text-[#d5cfc2]/75" : "text-[#5a6472]"
                              }`}
                            >
                              {phone.length}/10 digits
                            </p>
                          )}
                        </div>

                        <div className="col-span-2 sm:col-span-1">
                          <label
                            htmlFor="bk-country"
                            className="mb-1.5 block text-[12.5px] font-semibold sm:text-[13px]"
                          >
                            Country{" "}
                            <span
                              className={
                                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                              }
                            >
                              *
                            </span>
                          </label>
                          <select
                            id="bk-country"
                            value={country}
                            onChange={(e) => handleCountryChange(e.target.value)}
                            className={`${inputClass} cursor-pointer`}
                          >
                            {COUNTRY_OPTIONS.map((c) => (
                              <option key={c.name} value={c.name}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="bk-comments"
                          className="mb-1.5 block text-[13px] font-medium"
                        >
                          Additional comments (optional)
                        </label>
                        <textarea
                          id="bk-comments"
                          rows={3}
                          value={comments}
                          onChange={(e) => setComments(e.target.value)}
                          placeholder="Estimated arrival time, extra mattress request, or special notes"
                          className={`w-full rounded-[20px] border px-4 py-3 text-[14px] transition-colors focus:outline-none ${
                            isNight
                              ? "border-white/[0.14] bg-[#090e18] text-[#faf6ef] placeholder:text-[#d5cfc2]/40 focus:border-[#ebd089]"
                              : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#122030] placeholder:text-[#64707d]/65 focus:border-[#122030]"
                          }`}
                        />
                      </div>

                      {formError && (
                        <p
                          className={`mt-3 text-[13px] font-medium ${
                            isNight ? "text-[#f2b8b5]" : "text-[#9e1116]"
                          }`}
                        >
                          {formError}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-3 text-[13.5px] font-semibold transition-colors ${
                          isNight
                            ? "border-white/[0.16] text-[#faf6ef] hover:bg-white/5"
                            : "border-[#122030]/[0.16] bg-white text-[#122030] hover:border-[#122030]"
                        }`}
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold transition-colors sm:flex-none sm:min-w-[240px] ${
                          isNight
                            ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                            : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                        }`}
                      >
                        <span>Next: Review &amp; Request</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 3: REQUEST & BOOKING POLICIES */}
                {step === 3 && (
                  <div className="flex flex-col gap-5">
                    {/* Booking on Request Notice */}
                    <div className={`rounded-[24px] border p-6 sm:p-7 ${cardSurface}`}>
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                            isNight
                              ? "bg-[#ebd089]/15 text-[#ebd089]"
                              : "bg-[#f4f1ea] text-[#122030]"
                          }`}
                        >
                          <Info className="h-4 w-4" />
                        </span>
                        <h2 className="font-serif text-[25px] font-normal">
                          Booking on Request
                        </h2>
                      </div>

                      <div
                        className={`mt-4 space-y-2 rounded-[16px] p-5 text-[14.5px] leading-relaxed ${
                          isNight
                            ? "bg-[#090e18]/80 text-[#f0ece4]"
                            : "bg-[#faf8f4] text-[#243242]"
                        }`}
                      >
                        <p className="font-semibold">
                          No online payment required today.
                        </p>
                        <p>
                          Please note we verify room availability manually for
                          the dates selected. Once we receive your request, our
                          front desk will confirm within 24 hours.
                        </p>
                      </div>
                    </div>

                    {/* Booking Policies */}
                    <div className={`rounded-[24px] border p-6 sm:p-7 ${cardSurface}`}>
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                            isNight
                              ? "bg-[#ebd089]/15 text-[#ebd089]"
                              : "bg-[#f4f1ea] text-[#122030]"
                          }`}
                        >
                          <FileText className="h-4 w-4" />
                        </span>
                        <h2 className="font-serif text-[25px] font-normal">
                          Booking Policies
                        </h2>
                      </div>

                      <div className="mt-4 space-y-3">
                        {booking.rooms.map((room) => (
                          <div
                            key={room.id}
                            className={`rounded-[16px] p-4 text-[13.5px] leading-relaxed ${
                              isNight ? "bg-[#090e18]/75" : "bg-[#faf8f4]"
                            }`}
                          >
                            <p className="font-semibold">{room.name}</p>
                            <p
                              className={`mt-1 text-[14px] ${
                                isNight
                                  ? "text-[#e3ded3]"
                                  : "text-[#384657]"
                              }`}
                            >
                              Cancellation: If cancelled, modified, or in case
                              of no-show, the full booking item amount will be
                              charged.
                            </p>
                          </div>
                        ))}
                      </div>

                      <label className="mt-5 flex cursor-pointer items-start gap-3 text-[13.5px]">
                        <input
                          type="checkbox"
                          checked={agreedPolicies}
                          onChange={(e) => setAgreedPolicies(e.target.checked)}
                          className="mt-0.5 h-4 w-4 cursor-pointer accent-[#9e1116]"
                        />
                        <span>
                          I have read and agree to the Booking Policies above.
                        </span>
                      </label>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-3 text-[13.5px] font-semibold transition-colors ${
                          isNight
                            ? "border-white/[0.16] text-[#faf6ef] hover:bg-white/5"
                            : "border-[#122030]/[0.16] bg-white text-[#122030] hover:border-[#122030]"
                        }`}
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="button"
                        disabled={!agreedPolicies}
                        onClick={handleSubmitRequest}
                        className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:min-w-[260px] ${
                          isNight
                            ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                            : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                        }`}
                      >
                        <span>Submit Booking Request</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right 4 Columns: Clean Booking Summary (collapsible on mobile, always open on lg) */}
              <aside className="lg:col-span-4">
                <div className={`rounded-[22px] border p-5 sm:rounded-[24px] sm:p-7 ${cardSurface}`}>
                  <button
                    type="button"
                    onClick={() => setMobileSummaryOpen((prev) => !prev)}
                    aria-expanded={mobileSummaryOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 text-left lg:pointer-events-none"
                  >
                    <div>
                      <h2 className="font-serif text-[21px] font-normal sm:text-[23px]">
                        Booking Summary
                      </h2>
                      <p
                        className={`text-[12px] lg:hidden ${
                          isNight ? "text-[#d5cfc2]/75" : "text-[#5a6472]"
                        }`}
                      >
                        {booking.rooms.length}{" "}
                        {booking.rooms.length === 1 ? "room" : "rooms"} ·{" "}
                        {booking.nights}{" "}
                        {booking.nights === 1 ? "night" : "nights"} ·{" "}
                        {mobileSummaryOpen ? "Hide details" : "Tap to view"}
                      </p>
                    </div>
                    <span
                      className={`text-[20px] font-semibold tabular-nums lg:hidden ${
                        isNight ? "text-[#ebd089]" : "text-[#122030]"
                      }`}
                    >
                      {formatPeso(booking.totalPhp)}
                    </span>
                  </button>

                  <div
                    className={`${
                      mobileSummaryOpen ? "mt-4 block" : "hidden"
                    } lg:mt-0 lg:block`}
                  >

                  {firstName.trim() && lastName.trim() && (
                    <p className="mt-2 text-[14px] font-semibold">
                      {firstName.trim()} {lastName.trim()}
                    </p>
                  )}

                  {/* Dates */}
                  <div
                    className={`mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-[14px] p-4 text-[13.5px] ${
                      isNight ? "bg-[#090e18]/85" : "bg-[#f3eee5]"
                    }`}
                  >
                    <div>
                      <span className="block font-semibold">
                        {formatShortDate(booking.checkIn)}
                      </span>
                      <span
                        className={`text-[12px] font-medium ${
                          isNight ? "text-[#d5cfc2]" : "text-[#475363]"
                        }`}
                      >
                        from 2:00 PM
                      </span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 ${
                        isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                      }`}
                    />
                    <div className="text-right">
                      <span className="block font-semibold">
                        {formatShortDate(booking.checkOut)}
                      </span>
                      <span
                        className={`text-[12px] font-medium ${
                          isNight ? "text-[#d5cfc2]" : "text-[#475363]"
                        }`}
                      >
                        until 12:00 NN
                      </span>
                    </div>
                  </div>

                  <p
                    className={`mt-3 text-[12.5px] font-semibold ${
                      isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                    }`}
                  >
                    {booking.nights} {booking.nights === 1 ? "night" : "nights"}{" "}
                    · {booking.rooms.length}{" "}
                    {booking.rooms.length === 1 ? "room" : "rooms"} ·{" "}
                    {totalIncludedGuests} adults
                    {totalExtraGuests > 0 ? ` (+${totalExtraGuests} extra)` : ""}
                  </p>

                  {booking.promoCode && (
                    <p
                      className={`mt-2 inline-flex items-center gap-1.5 text-[12px] font-semibold ${
                        isNight ? "text-[#ebd089]/90" : "text-[#9e1116]"
                      }`}
                    >
                      <Tag className="h-3 w-3" />
                      <span>Promo: {booking.promoCode}</span>
                    </p>
                  )}

                  {/* Room Items */}
                  <ul
                    className={`mt-4 space-y-2.5 border-t pt-4 ${
                      isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                    }`}
                  >
                    {booking.rooms.map((room) => (
                      <li
                        key={room.id}
                        className="flex items-baseline justify-between gap-3 text-[14px]"
                      >
                        <div>
                          <span className="block font-semibold">
                            1 × {room.name}
                          </span>
                          <span
                            className={`text-[12.5px] ${
                              isNight ? "text-[#d5cfc2]" : "text-[#475363]"
                            }`}
                          >
                            {room.guests} adults
                            {room.extra > 0 ? ` + ${room.extra} extra` : ""}
                          </span>
                        </div>
                        <span className="shrink-0 font-semibold tabular-nums">
                          {formatPeso(room.subtotal)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Total */}
                  <div
                    className={`mt-5 flex items-baseline justify-between border-t pt-4 ${
                      isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                    }`}
                  >
                    <div>
                      <span
                        className={`block text-[11.5px] font-semibold uppercase tracking-[0.14em] ${
                          isNight ? "text-[#e3ded3]" : "text-[#384657]"
                        }`}
                      >
                        Total
                      </span>
                      <span
                        className={`text-[12px] ${
                          isNight ? "text-[#d5cfc2]" : "text-[#475363]"
                        }`}
                      >
                        Includes taxes &amp; fees
                      </span>
                    </div>
                    <span
                      className={`text-[24px] font-semibold tabular-nums ${
                        isNight ? "text-[#ebd089]" : "text-[#122030]"
                      }`}
                    >
                      {formatPeso(booking.totalPhp)}
                    </span>
                  </div>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </section>
      </main>

      <Footer mode={mode} />
    </div>
  );
}
