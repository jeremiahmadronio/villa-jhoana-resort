import type { Metadata } from "next";
import { LocationPage } from "@/components/LocationPage";

export const metadata: Metadata = {
  title: "Location & Directions | Villa Jhoana Resort",
  description:
    "Find Villa Jhoana Resort at 1070 Ibanez St., Carebi Subdivision, Brgy. San Isidro, Angono, Rizal — an hour from Manila with free on-site parking.",
};

export default function LocationRoute() {
  return <LocationPage />;
}
