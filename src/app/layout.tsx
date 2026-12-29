import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Pinyon_Script,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const pinyonScript = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Villa Jhoana Resort | Angono, Rizal",
  description:
    "Seven cozy rooms, a lagoon-blue pool with slides, and an events hall for every celebration — just an hour from Manila in Angono, Rizal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${cormorantGaramond.variable} ${pinyonScript.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden font-sans selection:bg-[#b11217]/20 selection:text-[#8f0e13]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
