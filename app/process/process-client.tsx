"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/typography/section-heading";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { GlassCard } from "@/components/cards/glass-card";

const phases = [
  {
    title: "01. Intelligence Gathering",
    description: "We audit your existing data, brand voice, and market competitors using our proprietary AI discovery tools.",
    details: ["Data Audit", "Competitive Intelligence", "Opportunity Mapping"]
  },
  {
    title: "02. Growth Architecture",
    description: "Our strategists design your autonomous growth roadmap, selecting the right AI models and conversion triggers.",
    details: ["Model Selection", "Funnel Design", "Strategic Roadmap"]
  },
  {
    title: "03. High-Fidelity Build",
    description: "We develop your cinematic web experience and integrate the AI backend for seamless autonomous operation.",
    details: ["Next.js/TS Development", "AI Agent Integration", "Cinematic UI/UX"]
  },
  {
    title: "04. Recursive Learning",
    description: "The system goes live and immediately begins collecting data to optimize every touchpoint automatically.",
    details: ["Real-time Analytics", "Automatic A/B Testing", "Behavioral Tuning"]
  },
];

export default function ProcessClient() {
  return (
    <main className="pt-32 pb-24 relative overflow-hidden">
      <Container>
        <SectionHeading subtitle="Methodology" align="left">
          The Engineering <br />
          <span className="text-muted-foreground italic font-serif">of High-Performance.</span>
        </SectionHeading>

        <div className="mt-20 space-y-32">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.title}
              variants={fadeIn(index % 2 === 0 ? "right" : "left", 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 md:gap-24 items-center`}
            >
              <div className="flex-1">
                <h2 className="text-4xl md:text-5xl font-bold mb-8">{phase.title}</h2>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  {phase.description}
                </p>
                <div className="flex flex-wrap gap-4">
                  {phase.details.map((detail) => (
                    <span key={detail} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-primary">
                      {detail}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex-1 w-full aspect-square rounded-[40px] bg-zinc-900 border border-white/10 relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-8xl font-black text-white/5">{index + 1}</span>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </main>
  );
}
