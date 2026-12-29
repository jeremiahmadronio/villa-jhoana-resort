"use client";

import React, { useMemo, useState } from "react";
import { Phone, Star } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

type PlatformFilter = "ALL" | "GOOGLE" | "TRIPADVISOR" | "FACEBOOK" | "BOOKING.COM";

const PLATFORM_SCORES: {
  id: Exclude<PlatformFilter, "ALL">;
  name: string;
  score: string;
  suffix?: string;
}[] = [
  { id: "GOOGLE", name: "Google", score: "4.0" },
  { id: "TRIPADVISOR", name: "TripAdvisor", score: "3.2" },
  { id: "FACEBOOK", name: "Facebook", score: "3.9" },
  { id: "BOOKING.COM", name: "Booking.com", score: "8.0", suffix: "/10" },
];

interface GuestReview {
  id: string;
  platform: Exclude<PlatformFilter, "ALL">;
  score10?: string;
  stars?: number;
  quote: string;
  author: string;
  date: string;
}

const REVIEWS: GuestReview[] = [
  {
    id: "rev-1",
    platform: "BOOKING.COM",
    score10: "10.0",
    quote:
      "Value for money, clean and staff service is superb! Highly recommended!",
    author: "Maria",
    date: "4 December",
  },
  {
    id: "rev-2",
    platform: "BOOKING.COM",
    score10: "8.0",
    quote:
      "Mediocre accommodation, but pleasant. Staff were friendly and favourable. Insects in the bathroom, no handrail in the slippery bathtub-shower room and very...",
    author: "Racacho",
    date: "3 days ago",
  },
  {
    id: "rev-3",
    platform: "GOOGLE",
    stars: 5,
    quote: "Left a 5-star rating. Excellent!",
    author: "Jhermie Cruz",
    date: "2 months ago",
  },
  {
    id: "rev-4",
    platform: "GOOGLE",
    stars: 5,
    quote: "Left a 5-star rating. Excellent!",
    author: "Mark Steven Madriaga",
    date: "23 days ago",
  },
  {
    id: "rev-5",
    platform: "GOOGLE",
    stars: 4,
    quote: "Left a 4-star rating. Very good!",
    author: "Aaron Pineda",
    date: "7 days ago",
  },
  {
    id: "rev-6",
    platform: "BOOKING.COM",
    score10: "8.0",
    quote: "There are no comments available for this review.",
    author: "Jhoan",
    date: "13 November",
  },
  {
    id: "rev-7",
    platform: "BOOKING.COM",
    score10: "8.0",
    quote:
      "Lovely bed, a good-sized room and a couch to sit on after swimming. Quiet street and accommodating front desk.",
    author: "Clarisse",
    date: "28 October",
  },
  {
    id: "rev-8",
    platform: "FACEBOOK",
    stars: 5,
    quote:
      "Great pool for family outings and kids loved the slides. Easy drive from Ortigas and plenty of parking inside.",
    author: "Paolo Reyes",
    date: "1 month ago",
  },
  {
    id: "rev-9",
    platform: "GOOGLE",
    stars: 4,
    quote:
      "Spacious venue for our family celebration and warm, helpful staff throughout the overnight stay.",
    author: "Katrina D.",
    date: "6 weeks ago",
  },
  {
    id: "rev-10",
    platform: "TRIPADVISOR",
    stars: 4,
    quote:
      "Nice getaway just outside Metro Manila. The lagoon pool and slides kept the kids busy all afternoon and the staff were courteous.",
    author: "Migs V.",
    date: "October",
  },
  {
    id: "rev-11",
    platform: "TRIPADVISOR",
    stars: 3,
    quote:
      "Good location in Angono with spacious rooms and free parking. Some bathroom fixtures could use updating, but overall a relaxing swim.",
    author: "Liza T.",
    date: "September",
  },
  {
    id: "rev-12",
    platform: "FACEBOOK",
    stars: 4,
    quote:
      "Booked the function hall and pool for our reunion. Smooth coordination with the front desk and clean pool water.",
    author: "Dennis M.",
    date: "2 months ago",
  },
];

const RATING_LABELS = [
  "",
  "1 / 5 · Needs work",
  "2 / 5 · Fair",
  "3 / 5 · Good",
  "4 / 5 · Very good",
  "5 / 5 · Excellent",
];

export function FeedbackPage() {
  const { mode } = useTheme();
  const isNight = mode === "night";

  const [activePlatform, setActivePlatform] = useState<PlatformFilter>("ALL");
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [stayDate, setStayDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const visibleReviews = useMemo(() => {
    if (activePlatform === "ALL") return REVIEWS;
    return REVIEWS.filter((r) => r.platform === activePlatform);
  }, [activePlatform]);

  const displayRating = hoveredRating || rating;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      setError("Please tap a star rating before sending.");
      return;
    }
    setError("");

    const subject = encodeURIComponent(
      `Guest Feedback (${rating}/5) — Villa Jhoana Resort`
    );
    const bodyLines = [
      `Rating: ${rating} / 5`,
      name.trim() ? `Name: ${name.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      stayDate.trim() ? `Stay Date: ${stayDate.trim()}` : null,
      "",
      "Feedback:",
      message.trim() || "(No additional notes)",
    ].filter((line): line is string => line !== null);

    const body = encodeURIComponent(bodyLines.join("\n"));
    window.location.href = `mailto:villajhoanaresort@yahoo.com?subject=${subject}&body=${body}`;
  };

  const cardSurface = isNight
    ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.05)]"
    : "border-[#122030]/[0.08] bg-white shadow-[0_16px_44px_-24px_rgba(18,32,48,0.11),0_2px_6px_rgba(18,32,48,0.03)]";

  const inputClass = isNight
    ? "w-full rounded-full border border-white/[0.14] bg-[#090e18] px-4 py-2.5 text-[14px] text-[#faf6ef] placeholder:text-[#d5cfc2]/40 focus:border-[#ebd089] focus:outline-none transition-colors"
    : "w-full rounded-full border border-[#122030]/[0.14] bg-[#faf8f4] px-4 py-2.5 text-[14px] text-[#122030] placeholder:text-[#64707d]/60 focus:border-[#122030] focus:outline-none transition-colors";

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
                  Feedback
                </p>
                <h1
                  className={`font-serif mt-1.5 text-[clamp(1.9rem,3vw,2.75rem)] font-normal leading-[1.08] tracking-[-0.02em] transition-colors duration-700 ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  What guests say after checking out.
                </h1>
              </div>

              <p
                className={`max-w-[350px] text-[13.5px] leading-[1.6] transition-colors duration-700 lg:text-right ${
                  isNight ? "text-[#d5cfc2]/75" : "text-[#525b66]"
                }`}
              >
                Ratings from Google, TripAdvisor, Facebook and Booking.com,
                including the notes we still need to work on.
              </p>
            </div>
          </div>
        </section>

        {/* Overall Rating Summary Banner */}
        <section className="mx-auto max-w-[1280px] px-5 pt-7 sm:px-8 sm:pt-9 lg:px-10">
          <div
            className={`flex flex-col justify-between gap-6 rounded-[24px] border p-6 transition-all duration-700 sm:p-8 lg:flex-row lg:items-center ${cardSurface}`}
          >
            {/* Left Overall Score (Clickable: All Reviews) */}
            <button
              type="button"
              onClick={() => setActivePlatform("ALL")}
              aria-pressed={activePlatform === "ALL"}
              className={`flex cursor-pointer items-center gap-5 rounded-[18px] p-2.5 text-left transition-all duration-200 ${
                activePlatform === "ALL"
                  ? isNight
                    ? "bg-white/[0.06] ring-1 ring-[#ebd089]/50"
                    : "bg-[#f3eee5] ring-1 ring-[#122030]/20"
                  : isNight
                    ? "hover:bg-white/[0.04]"
                    : "hover:bg-[#f3eee5]/60"
              }`}
            >
              <span
                className={`text-[44px] font-semibold leading-none tabular-nums tracking-[-0.03em] sm:text-[50px] ${
                  isNight ? "text-[#ebd089]" : "text-[#122030]"
                }`}
              >
                3.9
              </span>
              <div>
                <div className="flex items-center gap-1" aria-label="4 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i <= 4
                          ? isNight
                            ? "fill-[#ebd089] text-[#ebd089]"
                            : "fill-[#9e1116] text-[#9e1116]"
                          : isNight
                            ? "text-white/20"
                            : "text-[#122030]/20"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-[14px] font-semibold">
                  All reviews
                </p>
                <p
                  className={`text-[12.5px] ${
                    isNight ? "text-[#d5cfc2]/68" : "text-[#64707d]"
                  }`}
                >
                  from 953 guest reviews
                </p>
              </div>
            </button>

            {/* Right 4 Interactive Platform Filter Cards */}
            <div
              className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-3.5"
              role="tablist"
              aria-label="Filter reviews by platform"
            >
              {PLATFORM_SCORES.map((platform) => {
                const isSelected = activePlatform === platform.id;
                return (
                  <button
                    key={platform.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() =>
                      setActivePlatform((prev) =>
                        prev === platform.id ? "ALL" : platform.id
                      )
                    }
                    className={`min-w-[132px] cursor-pointer rounded-[16px] px-4 py-3.5 text-left transition-all duration-200 ${
                      isSelected
                        ? isNight
                          ? "bg-[#ebd089] text-[#0c1626] shadow-sm"
                          : "bg-[#122030] text-[#faf8f4] shadow-sm"
                        : isNight
                          ? "bg-[#090e18]/80 text-[#faf6ef] ring-1 ring-white/[0.06] hover:ring-[#ebd089]/45"
                          : "bg-[#f3eee5] text-[#122030] hover:bg-[#eae3d6]"
                    }`}
                  >
                    <span
                      className={`block text-[11.5px] font-medium ${
                        isSelected
                          ? "opacity-80"
                          : isNight
                            ? "text-[#d5cfc2]/70"
                            : "text-[#525b66]"
                      }`}
                    >
                      {platform.name}
                    </span>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="text-[20px] font-semibold leading-none tabular-nums">
                        {platform.score}
                      </span>
                      {platform.suffix && (
                        <span
                          className={`text-[12px] ${
                            isSelected
                              ? "opacity-75"
                              : isNight
                                ? "text-[#d5cfc2]/55"
                                : "text-[#64707d]"
                          }`}
                        >
                          {platform.suffix}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Recent Reviews Grid */}
        <section className="mx-auto max-w-[1280px] px-5 pt-14 sm:px-8 sm:pt-16 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                className={`font-serif text-[clamp(1.9rem,2.8vw,2.5rem)] font-normal leading-[1.1] tracking-[-0.02em] transition-colors duration-700 ${
                  isNight ? "text-[#faf6ef]" : "text-[#122030]"
                }`}
              >
                Recent reviews
              </h2>
              <p
                className={`mt-1 text-[12.5px] transition-colors duration-700 ${
                  isNight ? "text-[#d5cfc2]/60" : "text-[#64707d]"
                }`}
              >
                Scores appear as published. Booking.com ratings are out of 10.
              </p>
            </div>

            {/* Clear Platform Filter Pill Buttons */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter reviews by platform"
            >
              {(
                [
                  { id: "ALL", label: "All reviews", score: "3.9" },
                  { id: "GOOGLE", label: "Google", score: "4.0" },
                  { id: "TRIPADVISOR", label: "TripAdvisor", score: "3.2" },
                  { id: "FACEBOOK", label: "Facebook", score: "3.9" },
                  { id: "BOOKING.COM", label: "Booking.com", score: "8.0" },
                ] as { id: PlatformFilter; label: string; score: string }[]
              ).map((tab) => {
                const isSelected = activePlatform === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePlatform(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 ${
                      isSelected
                        ? isNight
                          ? "bg-[#ebd089] text-[#0c1626]"
                          : "bg-[#122030] text-[#faf8f4]"
                        : isNight
                          ? "border border-white/[0.14] bg-transparent text-[#d5cfc2]/85 hover:border-[#ebd089]/55 hover:text-[#faf6ef]"
                          : "border border-[#122030]/[0.14] bg-white text-[#2c3b4c] hover:border-[#122030]/40 hover:text-[#122030]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11.5px] tabular-nums ${
                        isSelected ? "opacity-80" : "opacity-60"
                      }`}
                    >
                      {tab.score}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className={`flex flex-col rounded-[22px] border p-6 transition-all duration-500 ${cardSurface}`}
              >
                {/* Score + Platform Header */}
                <div className="flex items-center justify-between gap-3">
                  {review.score10 ? (
                    <span
                      className={`inline-flex items-baseline gap-0.5 rounded-full px-3 py-1 text-[13px] font-semibold tabular-nums ${
                        isNight
                          ? "bg-[#ebd089] text-[#0c1626]"
                          : "bg-[#122030] text-[#faf8f4]"
                      }`}
                    >
                      <span>{review.score10}</span>
                      <span className="text-[10.5px] opacity-75">/10</span>
                    </span>
                  ) : (
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.stars} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i <= (review.stars ?? 0)
                              ? isNight
                                ? "fill-[#ebd089] text-[#ebd089]"
                                : "fill-[#9e1116] text-[#9e1116]"
                              : isNight
                                ? "text-white/20"
                                : "text-[#122030]/20"
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  <span
                    className={`text-[10.5px] font-semibold uppercase tracking-[0.14em] ${
                      isNight ? "text-[#d5cfc2]/55" : "text-[#64707d]"
                    }`}
                  >
                    {review.platform}
                  </span>
                </div>

                {/* Review Quote */}
                <p
                  className={`mt-4 flex-1 text-[14.5px] leading-[1.68] transition-colors duration-700 ${
                    isNight ? "text-[#ebe6da]/88" : "text-[#2c3b4c]"
                  }`}
                >
                  &ldquo;{review.quote}&rdquo;
                </p>

                {/* Author & Date Footer */}
                <div
                  className={`mt-5 flex items-baseline justify-between gap-3 border-t pt-4 text-[13px] transition-colors duration-700 ${
                    isNight ? "border-white/[0.08]" : "border-[#122030]/[0.08]"
                  }`}
                >
                  <span className="font-semibold">{review.author}</span>
                  <span
                    className={`text-[12px] ${
                      isNight ? "text-[#d5cfc2]/55" : "text-[#64707d]"
                    }`}
                  >
                    {review.date}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Leave Your Own Feedback Form + Rather Talk to a Person Sidebar */}
        <section className="mx-auto max-w-[1280px] px-5 pb-24 pt-14 sm:px-8 sm:pt-16 lg:px-10 lg:pb-28">
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            {/* Feedback Form Card */}
            <form
              onSubmit={handleSubmit}
              className={`rounded-[24px] border p-7 transition-all duration-700 sm:p-9 lg:col-span-8 ${cardSurface}`}
            >
              <h2
                className={`font-serif text-[clamp(1.75rem,2.4vw,2.2rem)] font-normal leading-tight tracking-[-0.015em] ${
                  isNight ? "text-[#faf6ef]" : "text-[#122030]"
                }`}
              >
                Leave your own feedback
              </h2>
              <p
                className={`mt-2 text-[14px] leading-relaxed ${
                  isNight ? "text-[#d5cfc2]/75" : "text-[#525b66]"
                }`}
              >
                Stayed with us recently? Tell us what worked and what
                didn&apos;t. It goes straight to the front desk.
              </p>

              {/* Star Rating Picker */}
              <div className="mt-6">
                <label className="block text-[13px] font-semibold">
                  How was your stay?{" "}
                  <span className={isNight ? "text-[#ebd089]" : "text-[#9e1116]"}>
                    *
                  </span>
                </label>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const active = starValue <= displayRating;
                    return (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => {
                          setRating(starValue);
                          setError("");
                        }}
                        onMouseEnter={() => setHoveredRating(starValue)}
                        onMouseLeave={() => setHoveredRating(0)}
                        aria-label={`Rate ${starValue} out of 5 stars`}
                        className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 ${
                          active
                            ? isNight
                              ? "border-[#ebd089] bg-[#ebd089]/15 text-[#ebd089]"
                              : "border-[#9e1116]/35 bg-[#9e1116]/[0.07] text-[#9e1116]"
                            : isNight
                              ? "border-white/[0.14] bg-[#090e18] text-white/35 hover:border-white/30"
                              : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#122030]/35 hover:border-[#122030]/35"
                        }`}
                      >
                        <Star
                          className={`h-4 w-4 ${active ? "fill-current" : ""}`}
                        />
                      </button>
                    );
                  })}

                  <span
                    className={`ml-1.5 text-[13px] ${
                      isNight ? "text-[#d5cfc2]/70" : "text-[#525b66]"
                    }`}
                  >
                    {displayRating > 0
                      ? RATING_LABELS[displayRating]
                      : "Tap to rate"}
                  </span>
                </div>

                {error && (
                  <p
                    className={`mt-2 text-[12.5px] font-medium ${
                      isNight ? "text-[#f2b8b5]" : "text-[#9e1116]"
                    }`}
                  >
                    {error}
                  </p>
                )}
              </div>

              {/* Name & Email Row */}
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fb-name"
                    className="mb-1.5 block text-[13px] font-medium"
                  >
                    Your name (optional)
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ana Santos"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="fb-email"
                    className="mb-1.5 block text-[13px] font-medium"
                  >
                    Email (optional)
                  </label>
                  <input
                    id="fb-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Stay Date */}
              <div className="mt-4">
                <label
                  htmlFor="fb-date"
                  className="mb-1.5 block text-[13px] font-medium"
                >
                  When did you stay? (optional)
                </label>
                <input
                  id="fb-date"
                  type="text"
                  value={stayDate}
                  onChange={(e) => setStayDate(e.target.value)}
                  placeholder="e.g. December 2026"
                  className={inputClass}
                />
              </div>

              {/* Feedback Message */}
              <div className="mt-4">
                <label
                  htmlFor="fb-message"
                  className="mb-1.5 block text-[13px] font-medium"
                >
                  Your feedback
                </label>
                <textarea
                  id="fb-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What did you enjoy? What could we do better?"
                  className={`w-full rounded-[20px] border px-4 py-3 text-[14px] transition-colors focus:outline-none ${
                    isNight
                      ? "border-white/[0.14] bg-[#090e18] text-[#faf6ef] placeholder:text-[#d5cfc2]/40 focus:border-[#ebd089]"
                      : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#122030] placeholder:text-[#64707d]/60 focus:border-[#122030]"
                  }`}
                />
              </div>

              {/* Submit Row */}
              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className={`cursor-pointer rounded-full px-6 py-3 text-[13.5px] font-semibold transition-all duration-200 ${
                    isNight
                      ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                      : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                  }`}
                >
                  Send feedback
                </button>
                <p
                  className={`text-[12px] ${
                    isNight ? "text-[#d5cfc2]/58" : "text-[#64707d]"
                  }`}
                >
                  Opens your mail app with the note pre-filled for
                  villajhoanaresort@yahoo.com.
                </p>
              </div>
            </form>

            {/* Right Sidebar: Rather Talk to a Person */}
            <aside className="lg:col-span-4">
              <div
                className={`rounded-[24px] border p-7 transition-all duration-700 ${cardSurface}`}
              >
                <h3
                  className={`font-serif text-[23px] font-normal leading-tight tracking-[-0.015em] ${
                    isNight ? "text-[#faf6ef]" : "text-[#122030]"
                  }`}
                >
                  Rather talk to a person?
                </h3>
                <p
                  className={`mt-3 text-[14px] leading-[1.68] ${
                    isNight ? "text-[#d5cfc2]/80" : "text-[#525b66]"
                  }`}
                >
                  If something went wrong during your stay, call the front desk
                  right away. We&apos;re available 24 hours and would rather fix
                  it while you&apos;re still here.
                </p>

                <a
                  href="tel:+639174535311"
                  className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold tabular-nums transition-all duration-200 ${
                    isNight
                      ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                      : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                  }`}
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>+63 917 453 5311</span>
                </a>

                <p
                  className={`mt-6 border-t pt-5 text-[12px] leading-relaxed transition-colors duration-700 ${
                    isNight
                      ? "border-white/[0.08] text-[#d5cfc2]/58"
                      : "border-[#122030]/[0.08] text-[#64707d]"
                  }`}
                >
                  Reviews are collected from Google, TripAdvisor, Facebook and
                  Booking.com. If we quote your feedback on this page,
                  we&apos;ll always ask first.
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
