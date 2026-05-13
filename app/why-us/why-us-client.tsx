"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/typography/section-heading";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { GlassCard } from "@/components/cards/glass-card";
import { CheckCircle2, ShieldCheck, Target, TrendingUp, Zap } from "lucide-react";

const advantages = [
  {
    title: "AI-First DNA",
    description: "We don't just 'use' AI. We architect our entire strategy around autonomous intelligence to ensure maximum efficiency.",
    icon: <Zap className="w-8 h-8 text-primary" />,
  },
  {
    title: "Cinematic Quality",
    description: "We bridge the gap between technical automation and premium visual storytelling, ensuring your brand looks as smart as it is.",
    icon: <Target className="w-8 h-8 text-blue-500" />,
  },
  {
    title: "Proven Results",
    description: "Our systems have delivered documented growth for 50+ brands, with an average ROI of 4.5x across our portfolio.",
    icon: <TrendingUp className="w-8 h-8 text-emerald-500" />,
  },
  {
    title: "Security & Trust",
    description: "We implement rigorous data protection and ethical AI practices to safeguard your brand's integrity and intellectual property.",
    icon: <ShieldCheck className="w-8 h-8 text-amber-500" />,
  },
];

export default function WhyUsClient() {
  return (
    <main className="pt-32 pb-24 relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -z-10" />

      <Container>
        <SectionHeading subtitle="Advantage" align="center">
          Why Brands Choose <br />
          <span className="text-muted-foreground italic font-serif">The FAMEIQ Standard.</span>
        </SectionHeading>

        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mt-20"
        >
          {advantages.map((adv, index) => (
            <motion.div key={adv.title} variants={fadeIn("up", index * 0.1)}>
              <GlassCard className="p-12 h-full flex flex-col md:flex-row gap-8 hover:border-primary/50 transition-all duration-500 rounded-[40px]">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center flex-shrink-0">
                  {adv.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4">{adv.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {adv.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {["Proprietary Models", "Expert Execution", "Recursive Optimization"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground/60">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Section */}
        <div className="mt-32 p-12 md:p-24 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-sm text-center">
           <h2 className="text-4xl md:text-6xl font-bold mb-12 tracking-tight">
             Beyond Traditional <br />
             <span className="text-muted-foreground">Marketing.</span>
           </h2>
           <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
              <div className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 text-left">
                <h4 className="text-lg font-bold mb-6 text-red-400 uppercase tracking-widest">Traditional Agencies</h4>
                <ul className="space-y-4 text-muted-foreground">
                  <li>• Manual, slow workflows</li>
                  <li>• Inconsistent data analysis</li>
                  <li>• Reactive strategies</li>
                  <li>• High overhead costs</li>
                </ul>
              </div>
              <div className="p-8 rounded-3xl bg-primary/10 border border-primary/30 text-left">
                <h4 className="text-lg font-bold mb-6 text-primary uppercase tracking-widest">FAMEIQ Intelligence</h4>
                <ul className="space-y-4 text-foreground font-medium">
                  <li>• Autonomous, 24/7 systems</li>
                  <li>• Real-time recursive learning</li>
                  <li>• Proactive growth modeling</li>
                  <li>• Optimized resource allocation</li>
                </ul>
              </div>
           </div>
        </div>
      </Container>
    </main>
  );
}
