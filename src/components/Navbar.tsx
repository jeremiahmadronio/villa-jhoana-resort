"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Phone, Sun, X } from "lucide-react";
import { VillaLogo } from "./VillaLogo";
import { useTheme } from "./ThemeProvider";

interface NavbarProps {
  transparentAtTop?: boolean;
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Gallery", href: "/gallery" },
  { label: "Packages", href: "/packages" },
  { label: "Location", href: "/location" },
  { label: "Feedback", href: "/feedback" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ transparentAtTop = false }: NavbarProps) {
  const { mode, toggleMode } = useTheme();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isNight = mode === "night";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showSolidBar = !transparentAtTop || scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        showSolidBar
          ? isNight
            ? "border-b border-white/10 bg-[#0a101b]/92 backdrop-blur-md"
            : "border-b border-[#122030]/[0.08] bg-[#faf8f4]/94 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="shrink-0 focus:outline-none"
          aria-label="Villa Jhoana Resort Home"
        >
          <VillaLogo mode={mode} className="text-[30px] sm:text-[34px]" />
        </Link>

        {/* Center: Clean Nav Links */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              (item.href === "/" && pathname === "/") ||
              (item.href !== "/" && pathname === item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-[13.5px] font-medium transition-colors duration-200 ${
                  isActive
                    ? isNight
                      ? "text-[#ebd089]"
                      : "text-[#9e1116]"
                    : isNight
                      ? "text-[#e9e4d8]/85 hover:text-[#f2d282]"
                      : "text-[#152233]/90 hover:text-[#a1121a]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Clean Minimal Controls */}
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Crisp Day / Night Toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={isNight}
            aria-label={`Switch to ${isNight ? "day" : "night"} ambiance`}
            onClick={toggleMode}
            className={`relative inline-flex h-[30px] w-[58px] cursor-pointer items-center rounded-full p-[3px] transition-colors duration-300 focus:outline-none ${
              isNight
                ? "bg-[#162033] ring-1 ring-white/20 hover:ring-[#ebd089]/50"
                : showSolidBar
                  ? "bg-[#e7e1d5] ring-1 ring-[#152233]/15 hover:ring-[#152233]/30"
                  : "bg-white/70 ring-1 ring-[#152233]/15 backdrop-blur-sm hover:bg-white/85"
            }`}
            title={isNight ? "Switch to Day view" : "Switch to Night view"}
          >
            {/* Subtle inactive track icons so both states are immediately obvious */}
            <span
              className={`pointer-events-none absolute left-[7px] flex items-center justify-center transition-opacity duration-300 ${
                isNight ? "text-[#ebd089]/45 opacity-100" : "opacity-0"
              }`}
              aria-hidden="true"
            >
              <Sun className="h-3 w-3 stroke-[2]" />
            </span>
            <span
              className={`pointer-events-none absolute right-[7px] flex items-center justify-center transition-opacity duration-300 ${
                isNight ? "opacity-0" : "text-[#152233]/40 opacity-100"
              }`}
              aria-hidden="true"
            >
              <Moon className="h-3 w-3 stroke-[2]" />
            </span>

            {/* Sliding Active Knob */}
            <span
              className={`relative z-10 flex h-[24px] w-[24px] items-center justify-center rounded-full transition-all duration-300 ease-out ${
                isNight
                  ? "translate-x-[28px] bg-[#ebd089] text-[#0c1626] shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
                  : "translate-x-0 bg-white text-[#d97706] shadow-[0_1px_4px_rgba(18,32,48,0.18)]"
              }`}
            >
              {isNight ? (
                <Moon className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Sun className="h-3.5 w-3.5 stroke-[2.25]" />
              )}
            </span>
          </button>

          {/* Phone Number */}
          <a
            href="tel:+639174535311"
            className={`hidden text-[13px] font-medium tabular-nums transition-colors duration-200 xl:inline-block ${
              isNight
                ? "text-[#e9e4d8]/90 hover:text-[#f2d282]"
                : "text-[#152233]/90 hover:text-[#a1121a]"
            }`}
          >
            +63 917 453 5311
          </a>

          {/* Primary CTA Pill */}
          <Link
            href="/rooms"
            className={`hidden items-center justify-center rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-200 sm:inline-flex ${
              isNight
                ? "bg-[#ebd089] text-[#0b1220] hover:bg-[#f2dc9f]"
                : "bg-[#1a3454] text-white hover:bg-[#122640]"
            }`}
          >
            Book a stay
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors lg:hidden ${
              isNight
                ? "border-white/20 bg-white/5 text-[#f8f4ec]"
                : "border-[#152233]/15 bg-white/50 text-[#152233]"
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <Menu className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          mobileMenuOpen ? "max-h-[460px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`border-t px-5 pb-5 pt-3 backdrop-blur-xl ${
            isNight
              ? "border-white/10 bg-[#0a101b]/96"
              : "border-[#122030]/10 bg-[#faf8f4]/98"
          }`}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-[15px] font-medium ${
                  isNight ? "text-[#f2ede3]" : "text-[#122030]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div
            className={`mt-3.5 flex flex-col gap-3 border-t pt-3.5 ${
              isNight ? "border-white/10" : "border-[#122030]/10"
            }`}
          >
            <a
              href="tel:+639174535311"
              className={`inline-flex items-center justify-center gap-2 text-sm font-medium ${
                isNight ? "text-[#e9e4d8]" : "text-[#152233]"
              }`}
            >
              <Phone className="h-4 w-4" />
              +63 917 453 5311
            </a>
            <Link
              href="/rooms"
              onClick={() => setMobileMenuOpen(false)}
              className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold ${
                isNight
                  ? "bg-[#ebd089] text-[#0b1220]"
                  : "bg-[#1a3454] text-white"
              }`}
            >
              Book a stay
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
