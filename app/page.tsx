import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { Services } from "@/components/sections/services";
import { CaseStudies } from "@/components/sections/case-studies";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { FinalCTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services />
      <CaseStudies />
      <Process />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
