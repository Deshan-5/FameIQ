import type { Metadata } from "next";
import { AboutClient } from "./about-client";

export const metadata: Metadata = {
  title: "About | FAMEIQ",
  description: "FAMEIQ is a premium AI-first growth company mastering the intersection of AI-driven intelligence and cinematic storytelling.",
};

export default function AboutPage() {
  return <AboutClient />;
}
