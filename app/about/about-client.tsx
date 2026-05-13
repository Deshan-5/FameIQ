"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { MaskedText } from "@/components/animations/masked-text";
import { GridBackground } from "@/components/effects/grid-background";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { GlassCard } from "@/components/cards/glass-card";
import { Brain, Cpu, Sparkles } from "lucide-react";

export function AboutClient() {
  return (
    <main className="pt-32 pb-24 relative overflow-hidden">
      <GridBackground />
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />

      <Container>
        {/* Hero Section */}
        <div className="max-w-4xl mb-32">
          <motion.div
            variants={staggerContainer(0.1, 0)}
            initial="hidden"
            animate="show"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-bold mb-8 uppercase tracking-widest">
              Our DNA
            </span>
            <div className="flex flex-col gap-4">
              <MaskedText className="text-5xl md:text-8xl font-bold tracking-tight leading-[0.9]">
                Intelligence
              </MaskedText>
              <MaskedText delay={0.1} className="text-5xl md:text-8xl font-bold tracking-tight leading-[0.9] text-muted-foreground">
                Meets Impact.
              </MaskedText>
            </div>
            <motion.p
              variants={fadeIn("up", 0.4)}
              className="mt-12 text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl"
            >
              FAMEIQ was founded on a single premise: that the future of brand growth belongs to those who master the intersection of AI-driven intelligence and cinematic storytelling.
            </motion.p>
          </motion.div>
        </div>

        {/* Vision Grid */}
        <motion.div
          variants={staggerContainer(0.2, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-32"
        >
          <motion.div variants={fadeIn("up", 0.1)}>
            <GlassCard className="h-full p-10 flex flex-col gap-6 hover:border-primary/30 transition-all duration-500">
              <Brain className="w-10 h-10 text-primary" />
              <h3 className="text-2xl font-bold">Cognitive Growth</h3>
              <p className="text-muted-foreground leading-relaxed">
                We don't just run ads; we build autonomous systems that learn, adapt, and scale your brand's authority 24/7.
              </p>
            </GlassCard>
          </motion.div>
          <motion.div variants={fadeIn("up", 0.2)}>
            <GlassCard className="h-full p-10 flex flex-col gap-6 hover:border-primary/30 transition-all duration-500">
              <Sparkles className="w-10 h-10 text-blue-400" />
              <h3 className="text-2xl font-bold">Cinematic UX</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every pixel is intentional. We create digital experiences that don't just look premium—they feel elite and command trust instantly.
              </p>
            </GlassCard>
          </motion.div>
          <motion.div variants={fadeIn("up", 0.3)}>
            <GlassCard className="h-full p-10 flex flex-col gap-6 hover:border-primary/30 transition-all duration-500">
              <Cpu className="w-10 h-10 text-emerald-400" />
              <h3 className="text-2xl font-bold">Recursive Scale</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our models are built for longevity. We focus on compound growth through data-driven refinement and aggressive scaling.
              </p>
            </GlassCard>
          </motion.div>
        </motion.div>

        {/* Narrative Section */}
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
              We aren't just an agency. <br />
              <span className="text-muted-foreground">We are your AI core.</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                In a world saturated with generic content and mediocre marketing, FAMEIQ acts as the catalyst for elite performance. We eliminate the noise by implementing high-precision AI systems that handle the heavy lifting of growth.
              </p>
              <p>
                Our team consists of engineers, designers, and strategists who live at the frontier of what's possible. We don't follow trends; we architect the systems that define them.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            variants={fadeIn("left", 0.4)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative aspect-square rounded-[40px] border border-white/10 bg-zinc-900/50 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="text-center">
                  <span className="text-9xl font-black text-white/5 uppercase select-none">Elite</span>
               </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </main>
  );
}
