import React, { Suspense } from "react";
import type { Metadata } from "next";
import { RatesPage } from "@/components/RatesPage";

export const metadata: Metadata = {
  description:
    "Explore all seven rooms at Villa Jhoana Resort in Angono, Rizal — from Deluxe C to the Presidential Suite — and estimate your stay.",
};

interface RoomsRouteProps {
  searchParams: Promise<{ room?: string }>;
}

async function RoomsWithParams({ searchParams }: RoomsRouteProps) {
  const { room } = await searchParams;
  return <RatesPage initialRoomId={room} />;
}

export default function RoomsRoute({ searchParams }: RoomsRouteProps) {
  return (
    <Suspense fallback={<RatesPage />}>
      <RoomsWithParams searchParams={searchParams} />
    </Suspense>
  );
}
