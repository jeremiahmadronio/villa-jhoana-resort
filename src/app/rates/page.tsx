import type { Metadata } from "next";
import { RatesPage } from "@/components/RatesPage";

export const metadata: Metadata = {
  title: "Rooms & Rates | Villa Jhoana Resort",
  description:
    "Explore all seven rooms at Villa Jhoana Resort in Angono, Rizal — from Deluxe C to the Presidential Suite — and estimate your stay.",
};

export default function RatesRoute() {
  return <RatesPage />;
}
