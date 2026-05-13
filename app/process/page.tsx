import type { Metadata } from "next";
import ProcessClient from "./process-client";

export const metadata: Metadata = {
  title: "Process | FAMEIQ",
  description: "Learn about the FAMEIQ recursive success model—a high-performance methodology for scaling brands with AI.",
};

export default function ProcessPage() {
  return <ProcessClient />;
}
