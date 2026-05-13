"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { MaskedText } from "@/components/animations/masked-text";
import { GridBackground } from "@/components/effects/grid-background";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/animations/magnetic";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-24 overflow-hidden">
      <GridBackground />
      
      {/* Dynamic Background Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full -z-10" 
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.3, 0.1] 
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-blue-500/10 blur-[150px] rounded-full -z-10" 
      />
      
      <Container>
        <motion.div
          variants={staggerContainer(0.1, 0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Side: Content */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div variants={fadeIn("up", 0.1)}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-semibold mb-8 backdrop-blur-md">
                <Sparkles className="w-3 h-3" />
                <span>Premium AI Growth Agency</span>
              </div>
              
              <div className="flex flex-col gap-2">
                <MaskedText className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.85]">
                  Scale
                </MaskedText>
                <MaskedText delay={0.1} className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.85]">
                  Faster.
                </MaskedText>
                <MaskedText delay={0.2} className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.85] text-muted-foreground">
                  With AI.
                </MaskedText>
              </div>
            </motion.div>

            <motion.p
              variants={fadeIn("up", 0.4)}
              className="text-xl md:text-2xl text-muted-foreground max-w-xl leading-relaxed font-medium"
            >
              Transforming modern brands through autonomous growth systems and cinematic digital experiences.
            </motion.p>

            <motion.div
              variants={fadeIn("up", 0.5)}
              className="flex flex-col sm:flex-row gap-4 mt-4"
            >
              <Magnetic>
                <Link 
                  href="/contact" 
                  className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-full px-10 h-16 text-lg shadow-[0_0_30px_rgba(124,58,237,0.3)] hover:shadow-[0_0_50px_rgba(124,58,237,0.5)] transition-all")}
                >
                  Start Your Engine <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link 
                  href="/portfolio" 
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-10 h-16 text-lg border-white/10 hover:bg-white/5 backdrop-blur-sm")}
                >
                  Selected Works
                </Link>
              </Magnetic>
            </motion.div>

            <motion.div
              variants={fadeIn("up", 0.6)}
              className="flex items-center gap-6 mt-8 p-4 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md w-fit"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-zinc-800 flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-zinc-700 to-zinc-900" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">50+ Projects Delivered</p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mt-0.5">Global Authority</p>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Visuals */}
          <motion.div
            variants={fadeIn("left", 0.4)}
            className="lg:col-span-5 relative hidden lg:block"
          >
            <div className="relative z-10 p-4">
              {/* Main AI Core Visual */}
              <div className="relative aspect-square w-full rounded-[40px] border border-white/10 bg-zinc-900/50 backdrop-blur-xl p-8 overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-blue-500/10" />
                 
                 {/* Animated Core */}
                 <div className="relative w-full h-full flex items-center justify-center">
                    <motion.div 
                      animate={{ 
                        rotate: 360,
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute w-64 h-64 rounded-full border-2 border-dashed border-primary/30"
                    />
                    <motion.div 
                      animate={{ 
                        rotate: -360,
                        scale: [1.1, 1, 1.1],
                      }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                      className="absolute w-48 h-48 rounded-full border-2 border-dashed border-blue-500/20"
                    />
                    
                    <motion.div 
                      whileHover={{ scale: 1.2 }}
                      className="relative w-32 h-32 rounded-3xl bg-primary shadow-[0_0_60px_rgba(124,58,237,0.6)] flex items-center justify-center z-20 group-hover:rotate-12 transition-transform duration-500"
                    >
                      <Sparkles className="w-12 h-12 text-white" />
                    </motion.div>
                    
                    {/* Pulsing Rings */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                       {[1, 2, 3].map((i) => (
                         <motion.div
                           key={i}
                           animate={{ 
                             scale: [1, 2.5],
                             opacity: [0.5, 0] 
                           }}
                           transition={{ 
                             duration: 3, 
                             repeat: Infinity, 
                             delay: i * 1,
                             ease: "easeOut" 
                           }}
                           className="absolute w-32 h-32 rounded-full border border-primary/50"
                         />
                       ))}
                    </div>
                 </div>

                 {/* Floating Data Tags */}
                 <motion.div 
                   animate={{ y: [0, -15, 0] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                   className="absolute top-12 left-12 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl"
                 >
                   <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Intelligence</span>
                   <div className="text-sm font-bold mt-1">99.2% Accuracy</div>
                 </motion.div>

                 <motion.div 
                   animate={{ y: [0, 15, 0] }}
                   transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                   className="absolute bottom-12 right-12 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl"
                 >
                   <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">Growth</span>
                   <div className="text-sm font-bold mt-1">+420% Expansion</div>
                 </motion.div>
              </div>

              {/* Decorative Blur Orbs */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/30 blur-[60px] rounded-full -z-10" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 blur-[60px] rounded-full -z-10" />
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
