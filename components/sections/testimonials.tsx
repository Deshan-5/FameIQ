"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/typography/section-heading";
import { GlassCard } from "@/components/cards/glass-card";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "FAMEIQ didn't just rebuild our website; they rebuilt our entire growth engine. The AI automation alone saved us 20+ hours a week.",
    author: "Sarah Jenkins",
    role: "CEO, EcoStream",
  },
  {
    quote: "The visual polish and cinematic feel of our new platform instantly increased our perceived brand value. Conversion rates are up 45%.",
    author: "Marcus Chen",
    role: "Founder, Nova SaaS",
  },
  {
    quote: "Working with an agency that actually understands the intersection of AI and conversion is a game changer. Elite work.",
    author: "Elena Rodriguez",
    role: "Marketing Director, Lumina",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 overflow-hidden">
      <Container>
        <SectionHeading subtitle="Testimonials" align="center">
          Trusted by <br />
          <span className="text-muted-foreground">Visionary Leaders</span>
        </SectionHeading>

        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, index) => (
            <motion.div key={t.author} variants={fadeIn("up", index * 0.1)}>
              <GlassCard className="h-full flex flex-col gap-6 p-10 hover:border-white/20 transition-all duration-500">
                <Quote className="w-10 h-10 text-primary opacity-20" />
                <p className="text-lg text-muted-foreground leading-relaxed italic">
                  "{t.quote}"
                </p>
                <div className="mt-auto flex flex-col">
                  <span className="font-bold text-foreground">{t.author}</span>
                  <span className="text-xs text-primary uppercase tracking-widest mt-1">
                    {t.role}
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
