"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { fadeIn } from "@/lib/motion";

const logos = [
  "Brand One", "Brand Two", "Brand Three", "Brand Four", "Brand Five", "Brand Six"
];

export function TrustedBy() {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.02]">
      <Container>
        <motion.div
          variants={fadeIn("up", 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col items-center gap-10"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Trusted by industry leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {logos.map((logo) => (
              <span key={logo} className="text-xl md:text-2xl font-bold tracking-tighter">
                {logo}
              </span>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
