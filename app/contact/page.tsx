import type { Metadata } from "next";
import ContactClient from "./contact-client";

export const metadata: Metadata = {
  title: "Contact | FAMEIQ",
  description: "Initiate your growth engine. Reach out to FAMEIQ to start your intelligence-driven brand transformation.",
};

export default function ContactPage() {
  return <ContactClient />;
}
