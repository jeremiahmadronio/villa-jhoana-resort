"use client";

import React from "react";
import { useTheme } from "./ThemeProvider";
import { Hero } from "./Hero";
import { WelcomeSection } from "./WelcomeSection";
import { ServicesSection } from "./ServicesSection";
import { RoomsSection } from "./RoomsSection";
import { ExperiencesSection } from "./ExperiencesSection";
import { VisitSection } from "./VisitSection";
import { Footer } from "./Footer";

export function ResortPage() {
  const { mode } = useTheme();

  return (
    <main
      className={`min-h-screen transition-colors duration-700 ${
        mode === "night"
          ? "bg-[#090e18] text-[#f8f4ec]"
          : "bg-[#faf8f4] text-[#122030]"
      }`}
    >
      <Hero mode={mode} />
      <WelcomeSection mode={mode} />
      <ServicesSection mode={mode} />
      <RoomsSection mode={mode} />
      <ExperiencesSection mode={mode} />
      <VisitSection mode={mode} />
      <Footer mode={mode} />
    </main>
  );
}
