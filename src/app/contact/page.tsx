import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us | Villa Jhoana Resort",
  description:
    "Reach Villa Jhoana Resort in Angono, Rizal — call or text our 24-hour front desk at +63 917 453 5311 or send us a message directly.",
};

export default function ContactRoute() {
  return <ContactPage />;
}
