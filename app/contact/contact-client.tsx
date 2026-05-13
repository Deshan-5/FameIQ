"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/typography/section-heading";
import { fadeIn } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/cards/glass-card";
import { Mail, MessageSquare, Phone } from "lucide-react";

export default function ContactClient() {
  return (
    <main className="pt-32 pb-24 relative overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          {/* Left Side: Content */}
          <motion.div
            variants={fadeIn("right", 0.1)}
            initial="hidden"
            animate="show"
          >
            <SectionHeading subtitle="Connect" align="left">
              Initiate Your <br />
              <span className="text-muted-foreground italic font-serif">Growth Engine.</span>
            </SectionHeading>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-md mb-12">
              Ready to transcend traditional growth? Fill out the form or reach out directly to start your intelligence-driven journey.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email Us</p>
                  <p className="text-lg font-bold">hello@fameiq.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                  <MessageSquare className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Chat With Us</p>
                  <p className="text-lg font-bold">Schedule a Discovery Call</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            variants={fadeIn("left", 0.3)}
            initial="hidden"
            animate="show"
          >
            <GlassCard className="p-8 md:p-12 rounded-[40px] border-white/10 hover:border-primary/30 transition-all duration-700">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl h-14 px-6 focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Email</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl h-14 px-6 focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Project Goal</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl h-14 px-6 focus:outline-none focus:border-primary/50 transition-colors appearance-none">
                    <option className="bg-zinc-950">AI Automation</option>
                    <option className="bg-zinc-950">Growth Strategy</option>
                    <option className="bg-zinc-950">Premium Web Rebuild</option>
                    <option className="bg-zinc-950">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Message</label>
                  <textarea 
                    placeholder="Tell us about your brand vision..." 
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>
                <Button size="lg" className="w-full rounded-full h-16 text-lg shadow-[0_0_30px_rgba(124,58,237,0.3)]">
                  Submit Initiation
                </Button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </Container>
    </main>
  );
}
