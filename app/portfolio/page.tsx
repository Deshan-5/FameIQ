import type { Metadata } from "next";
import PortfolioClient from "./portfolio-client";

export const metadata: Metadata = {
  title: "Portfolio | FAMEIQ",
  description: "Explore our archive of high-impact AI growth projects and cinematic digital experiences.",
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
