"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/typography/section-heading";
import { GlassCard } from "@/components/cards/glass-card";
import { Spotlight } from "@/components/effects/spotlight";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { Sparkles, BarChart3, Globe, Zap, Cpu, MousePointer2 } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "AI Automation",
    description: "Streamline your workflows with custom AI agents and automated content pipelines that save hundreds of hours.",
    icon: <Cpu className="w-8 h-8 text-primary" />,
    gradient: "from-purple-500/20 to-transparent",
    accent: "bg-primary",
  },
  {
    title: "Growth Strategy",
    description: "Data-driven roadmaps designed to scale visibility and customer acquisition through AI-powered market analysis.",
    icon: <BarChart3 className="w-8 h-8 text-blue-500" />,
    gradient: "from-blue-500/20 to-transparent",
    accent: "bg-blue-500",
  },
  {
    title: "Premium Web Design",
    description: "Cinematic, high-converting digital experiences that position your brand as a leader in your industry.",
    icon: <MousePointer2 className="w-8 h-8 text-emerald-500" />,
    gradient: "from-emerald-500/20 to-transparent",
    accent: "bg-emerald-500",
  },
  {
    title: "Content Systems",
    description: "Scale your presence with AI-assisted content creation that maintains your unique brand voice and authority.",
    icon: <Sparkles className="w-8 h-8 text-amber-500" />,
    gradient: "from-amber-500/20 to-transparent",
    accent: "bg-amber-500",
  },
];

export function Services() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -left-20 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full -z-10" 
      />

      <Container>
        <SectionHeading subtitle="Ecosystem" align="center">
          The Future of <br />
          <span className="text-muted-foreground italic font-serif">Digital Authority.</span>
        </SectionHeading>

        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={service.title} variants={fadeIn("up", index * 0.1)}>
              <Spotlight className="h-full rounded-[32px]">
                <GlassCard className="h-full flex flex-col gap-8 p-10 group hover:border-primary/50 transition-all duration-700 cursor-default rounded-[32px]">
                  {/* Icon Area */}
                  <div className="relative w-16 h-16">
                    <div className={cn(
                      "absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500",
                      service.accent
                    )} />
                    <div className={cn(
                      "relative w-full h-full rounded-2xl flex items-center justify-center bg-zinc-900 border border-white/10 group-hover:border-primary/50 group-hover:-translate-y-2 transition-all duration-500",
                    )}>
                      {service.icon}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-auto">
                     <motion.div 
                       initial={{ scaleX: 0 }}
                       whileInView={{ scaleX: 1 }}
                       transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                       className={cn("h-0.5 w-full origin-left opacity-20", service.accent)} 
                     />
                  </div>
                </GlassCard>
              </Spotlight>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
