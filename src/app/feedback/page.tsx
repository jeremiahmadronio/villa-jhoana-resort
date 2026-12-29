import type { Metadata } from "next";
import { FeedbackPage } from "@/components/FeedbackPage";

export const metadata: Metadata = {
  title: "Guest Feedback & Reviews | Villa Jhoana Resort",
  description:
    "Read guest reviews from Google, TripAdvisor, Facebook, and Booking.com, or send your feedback directly to the Villa Jhoana Resort front desk.",
};

export default function FeedbackRoute() {
  return <FeedbackPage />;
}
