"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const INQUIRY_TOPICS = [
  "General inquiry",
  "Room reservation",
  "Swimming & cottages",
  "Events & venue booking",
];

const CONTACT_STORAGE_KEY = "villa-jhoana-contact-inquiries-v1";

interface SubmittedInquiry {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export function ContactPage() {
  const { mode } = useTheme();
  const isNight = mode === "night";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    setError("");

    const inquiry: SubmittedInquiry = {
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
    };

    try {
      const existingRaw = window.localStorage.getItem(CONTACT_STORAGE_KEY);
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const next = [
        { ...inquiry, createdAt: new Date().toISOString() },
        ...(Array.isArray(existing) ? existing : []),
      ];
      window.localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }

    setSubmitted(inquiry);
    setFullName("");
    setEmail("");
    setPhone("");
    setTopic(INQUIRY_TOPICS[0]);
    setMessage("");
  };

  const cardSurface = isNight
    ? "border-white/[0.1] bg-[#0e1627]/92 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.05)]"
    : "border-[#122030]/[0.08] bg-white shadow-[0_16px_44px_-24px_rgba(18,32,48,0.11),0_2px_6px_rgba(18,32,48,0.03)]";

  const iconBadgeClass = isNight
    ? "border-white/[0.08] bg-white/[0.06] text-[#ebd089]"
    : "border-[#122030]/[0.06] bg-[#f4f1ea] text-[#122030]/85";

  const inputClass = isNight
    ? "w-full rounded-full border border-white/[0.14] bg-[#090e18] px-4 py-2.5 text-[14px] text-[#faf6ef] placeholder:text-[#d5cfc2]/40 focus:border-[#ebd089] focus:outline-none transition-colors"
    : "w-full rounded-full border border-[#122030]/[0.14] bg-[#faf8f4] px-4 py-2.5 text-[14px] text-[#122030] placeholder:text-[#64707d]/65 focus:border-[#122030] focus:outline-none transition-colors";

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
          <div className="mx-auto max-w-[1280px] px-5 pb-5 pt-6 sm:px-8 lg:px-10">
            <p
              className={`text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 ${
                isNight ? "text-[#ebd089]" : "text-[#9e1116]"
              }`}
            >
              Contact Us
            </p>
            <h1
              className={`font-serif mt-1 text-[clamp(1.6rem,6vw,2.1rem)] font-normal leading-[1.08] tracking-[-0.02em] transition-colors duration-700 sm:text-[clamp(1.9rem,2.9vw,2.6rem)] ${
                isNight ? "text-[#faf6ef]" : "text-[#122030]"
              }`}
            >
              Get in touch with our front desk.
            </h1>
          </div>
        </section>

        {/* Main 2-Column Layout */}
        <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-5 sm:px-8 sm:pb-24 sm:pt-7 lg:px-10 lg:pb-28">
          <div className="grid grid-cols-1 items-start gap-5 sm:gap-7 lg:grid-cols-12">
            {/* Left Column: Essential Resort Contact Info */}
            <aside
              className={`overflow-hidden rounded-[20px] border transition-all duration-700 sm:rounded-[24px] lg:col-span-5 ${cardSurface}`}
            >
              <div
                className={`divide-y ${
                  isNight ? "divide-white/[0.08]" : "divide-[#122030]/[0.08]"
                }`}
              >
                {/* Call or Text */}
                <div className="flex items-start gap-3.5 p-4 sm:gap-4 sm:p-7">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${iconBadgeClass}`}
                    aria-hidden="true"
                  >
                    <Phone className="h-4 w-4 stroke-[1.75]" />
                  </span>
                  <div>
                    <p
                      className={`text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-[10.5px] ${
                        isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                      }`}
                    >
                      Call or text
                    </p>
                    <a
                      href="tel:+639174535311"
                      className={`mt-0.5 block text-[17px] font-semibold tabular-nums transition-colors sm:mt-1 sm:text-[19px] ${
                        isNight
                          ? "text-[#faf6ef] hover:text-[#ebd089]"
                          : "text-[#122030] hover:text-[#9e1116]"
                      }`}
                    >
                      +63 917 453 5311
                    </a>
                    <p
                      className={`mt-0.5 text-[12.5px] sm:mt-1 sm:text-[13px] ${
                        isNight ? "text-[#d5cfc2]/70" : "text-[#5a6472]"
                      }`}
                    >
                      Front desk answers 24 hours, every day.
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5 p-4 sm:gap-4 sm:p-7">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${iconBadgeClass}`}
                    aria-hidden="true"
                  >
                    <Mail className="h-4 w-4 stroke-[1.75]" />
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-[10.5px] ${
                        isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                      }`}
                    >
                      Email
                    </p>
                    <a
                      href="mailto:villajhoanaresort@yahoo.com"
                      className={`mt-0.5 block break-all text-[15px] font-semibold transition-colors sm:mt-1 sm:text-[16px] ${
                        isNight
                          ? "text-[#faf6ef] hover:text-[#ebd089]"
                          : "text-[#122030] hover:text-[#9e1116]"
                      }`}
                    >
                      villajhoanaresort@yahoo.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5 p-4 sm:gap-4 sm:p-7">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${iconBadgeClass}`}
                    aria-hidden="true"
                  >
                    <MapPin className="h-4 w-4 stroke-[1.75]" />
                  </span>
                  <div>
                    <p
                      className={`text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-[10.5px] ${
                        isNight ? "text-[#ebd089]" : "text-[#9e1116]"
                      }`}
                    >
                      Visit
                    </p>
                    <p
                      className={`mt-0.5 text-[14px] font-medium leading-relaxed sm:mt-1 sm:text-[15px] ${
                        isNight ? "text-[#faf6ef]" : "text-[#122030]"
                      }`}
                    >
                      1070 Ibanez St., Carebi Subdivision, Brgy. San Isidro,
                      Angono, Rizal, Philippines
                    </p>
                    <Link
                      href="/location"
                      className={`mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold transition-colors sm:mt-2 ${
                        isNight
                          ? "text-[#ebd089] hover:text-[#fae6b1]"
                          : "text-[#9e1116] hover:text-[#122030]"
                      }`}
                    >
                      <span>View map &amp; directions</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Column: Clean, Focused Message Form */}
            <form
              onSubmit={handleSubmit}
              className={`rounded-[20px] border p-5 transition-all duration-700 sm:rounded-[24px] sm:p-8 lg:col-span-7 ${cardSurface}`}
            >
              <h2
                className={`font-serif text-[23px] font-normal leading-tight tracking-[-0.015em] sm:text-[28px] ${
                  isNight ? "text-[#faf6ef]" : "text-[#122030]"
                }`}
              >
                Send us a message
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:mt-6 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[13px] font-medium"
                  >
                    Full name{" "}
                    <span
                      className={isNight ? "text-[#ebd089]" : "text-[#9e1116]"}
                    >
                      *
                    </span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ana Santos"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[13px] font-medium"
                  >
                    Email{" "}
                    <span
                      className={isNight ? "text-[#ebd089]" : "text-[#9e1116]"}
                    >
                      *
                    </span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-[13px] font-medium"
                  >
                    Contact phone (optional)
                  </label>
                  <div
                    className={`flex items-center overflow-hidden rounded-full border transition-colors ${
                      isNight
                        ? "border-white/[0.14] bg-[#090e18] focus-within:border-[#ebd089]"
                        : "border-[#122030]/[0.14] bg-[#faf8f4] focus-within:border-[#122030]"
                    }`}
                  >
                    <span
                      className={`shrink-0 border-r px-3.5 py-2.5 text-[13px] font-semibold tabular-nums ${
                        isNight
                          ? "border-white/[0.12] text-[#ebd089]"
                          : "border-[#122030]/[0.12] text-[#122030]"
                      }`}
                    >
                      +63
                    </span>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                      }
                      placeholder="9174535311"
                      className={`w-full bg-transparent px-3.5 py-2.5 text-[14px] tabular-nums focus:outline-none ${
                        isNight
                          ? "text-[#faf6ef] placeholder:text-[#d5cfc2]/40"
                          : "text-[#122030] placeholder:text-[#64707d]/65"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="mb-1.5 block text-[13px] font-medium"
                  >
                    Send to
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className={`${inputClass} cursor-pointer`}
                  >
                    {INQUIRY_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[13px] font-medium"
                >
                  Message{" "}
                  <span
                    className={isNight ? "text-[#ebd089]" : "text-[#9e1116]"}
                  >
                    *
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. We're 6 adults and 3 kids looking for a room on Jan 9–10, plus a table by the pool."
                  className={`w-full rounded-[20px] border px-4 py-3 text-[14px] transition-colors focus:outline-none ${
                    isNight
                      ? "border-white/[0.14] bg-[#090e18] text-[#faf6ef] placeholder:text-[#d5cfc2]/40 focus:border-[#ebd089]"
                      : "border-[#122030]/[0.14] bg-[#faf8f4] text-[#122030] placeholder:text-[#64707d]/65 focus:border-[#122030]"
                  }`}
                />
              </div>

              {error && (
                <p
                  className={`mt-3 text-[13px] font-medium ${
                    isNight ? "text-[#f2b8b5]" : "text-[#9e1116]"
                  }`}
                >
                  {error}
                </p>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold transition-all duration-200 sm:w-auto ${
                    isNight
                      ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                      : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                  }`}
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send message</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer mode={mode} />

      {/* Message Sent Success Pop-up */}
      {submitted && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Message sent"
          onClick={() => setSubmitted(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060a12]/75 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-md rounded-[24px] border p-7 shadow-2xl transition-colors duration-300 sm:p-8 ${
              isNight
                ? "border-white/[0.12] bg-[#0e1627] text-[#f8f4ec]"
                : "border-[#122030]/[0.1] bg-white text-[#122030]"
            }`}
          >
            <button
              type="button"
              onClick={() => setSubmitted(null)}
              aria-label="Close popup"
              className={`absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${
                isNight
                  ? "text-[#e9e4d8]/75 hover:bg-white/10"
                  : "text-[#122030]/65 hover:bg-[#122030]/[0.06]"
              }`}
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full ${
                isNight
                  ? "bg-[#ebd089]/15 text-[#ebd089]"
                  : "bg-[#9e1116]/10 text-[#9e1116]"
              }`}
            >
              <CheckCircle2 className="h-6 w-6" />
            </div>

            <h3
              className={`font-serif mt-4 text-[26px] font-normal leading-tight ${
                isNight ? "text-[#faf6ef]" : "text-[#122030]"
              }`}
            >
              Message sent!
            </h3>
            <p
              className={`mt-2 text-[14px] leading-relaxed ${
                isNight ? "text-[#d5cfc2]/80" : "text-[#525b66]"
              }`}
            >
              Thank you, <strong className="font-semibold">{submitted.name}</strong>.
              Your {submitted.topic.toLowerCase()} has been received.
            </p>

            <div
              className={`mt-5 rounded-[16px] p-4 text-[13.5px] leading-relaxed ${
                isNight ? "bg-[#090e18]/80" : "bg-[#faf8f4]"
              }`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-65">
                {submitted.topic}
              </p>
              <p className="mt-1.5 line-clamp-3 opacity-90">
                {submitted.message}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="tel:+639174535311"
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors ${
                  isNight
                    ? "bg-[#ebd089] text-[#0c1626] hover:bg-[#f4dda0]"
                    : "bg-[#122030] text-[#faf8f4] hover:bg-[#1c334d]"
                }`}
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call front desk</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className={`cursor-pointer rounded-full border px-4 py-2.5 text-[13.5px] font-semibold transition-colors ${
                  isNight
                    ? "border-white/[0.16] text-[#e9e4d8] hover:bg-white/10"
                    : "border-[#122030]/[0.16] text-[#122030] hover:bg-[#122030]/[0.05]"
                }`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
