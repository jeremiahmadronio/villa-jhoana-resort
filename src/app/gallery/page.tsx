import type { Metadata } from "next";
import { GalleryPage } from "@/components/GalleryPage";

export const metadata: Metadata = {
  description:
    "Browse photos of Villa Jhoana Resort in Angono, Rizal — the lagoon pool, grounds, function spaces, and seven cozy rooms.",
};

export default function GalleryRoute() {
  return <GalleryPage />;
}
