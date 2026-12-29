import type { Metadata } from "next";
import { RatesPage } from "@/components/RatesPage";

export const metadata: Metadata = {
  title: "Rooms | Villa Jhoana Resort",
  description:
    "Explore all seven rooms at Villa Jhoana Resort in Angono, Rizal — from Deluxe C to the Presidential Suite — and estimate your stay.",
};

interface RoomsRouteProps {
  searchParams: Promise<{ room?: string }>;
}

export default async function RoomsRoute({ searchParams }: RoomsRouteProps) {
  const { room } = await searchParams;
  return <RatesPage initialRoomId={room} />;
}
