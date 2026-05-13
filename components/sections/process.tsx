"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/typography/section-heading";
import { fadeIn, staggerContainer } from "@/lib/motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "Deep dive into your brand, audience, and goals to identify AI-driven growth opportunities.",
  },
  {
    number: "02",
    title: "Strategy",
    description: "Architecting a custom roadmap combining automation, content, and conversion strategy.",
  },
  {
    number: "03",
    title: "Build",
    description: "Developing your intelligence-driven systems and high-performing digital experiences.",
  },
  {
    number: "04",
    title: "Optimize",
    description: "Continuous testing and refinement using real-time data to maximize performance.",
  },
  {
    number: "05",
    title: "Scale",
    description: "Aggressive growth execution to dominate your niche and scale your brand authority.",
  },
];

export function Process() {
  return (
    <section className="py-32 relative">
      <Container>
        <SectionHeading subtitle="The Loop" align="left">
          Our Recursive <br />
          <span className="text-muted-foreground italic font-serif">Success Model.</span>
        </SectionHeading>

        <div className="relative mt-24">
          <motion.div
            variants={staggerContainer(0.2, 0)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-5 gap-12"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={fadeIn("up", index * 0.1)}
                className="group relative"
              >
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute top-8 left-[50%] right-[-50%] h-px bg-gradient-to-r from-primary/50 to-transparent hidden md:block" />
                )}
                
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center text-xl font-black text-primary mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-[0_0_20px_rgba(124,58,237,0)] group-hover:shadow-[0_0_30px_rgba(124,58,237,0.4)]">
                    {step.number}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        {/* Large Background Text */}
        <div className="absolute -bottom-10 right-0 text-[15vw] font-black text-white/[0.02] select-none pointer-events-none uppercase tracking-tighter leading-none">
           Recursive
        </div>
      </Container>
    </section>
  );
}
