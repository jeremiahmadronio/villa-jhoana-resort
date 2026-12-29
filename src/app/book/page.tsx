import type { Metadata } from "next";
import { BookingPage } from "@/components/BookingPage";

export const metadata: Metadata = {
  description:
    "Complete your room reservation request at Villa Jhoana Resort in Angono, Rizal in three simple steps.",
};

export default function BookRoute() {
  return <BookingPage />;
}
