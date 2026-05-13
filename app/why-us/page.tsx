import type { Metadata } from "next";
import WhyUsClient from "./why-us-client";

export const metadata: Metadata = {
  title: "Why Us | FAMEIQ",
  description: "Discover why world-class brands choose FAMEIQ for intelligence-driven growth and cinematic digital authority.",
};

export default function WhyUsPage() {
  return <WhyUsClient />;
}
