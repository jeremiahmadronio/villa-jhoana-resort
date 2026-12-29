import type { Metadata } from "next";
import { PackagesPage } from "@/components/PackagesPage";

export const metadata: Metadata = {
  title: "Packages & Swimming Rates | Villa Jhoana Resort",
  description:
    "View Villa Jhoana Resort swimming rates (Day Use, Whole Day, Overnight), cottages and tents, corkage fees, and Rainy Days Promo room deals in Angono, Rizal.",
};

export default function PackagesRoute() {
  return <PackagesPage />;
}
