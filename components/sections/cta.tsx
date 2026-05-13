"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { buttonVariants } from "@/components/ui/button";
import { fadeIn } from "@/lib/motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/animations/magnetic";

export function FinalCTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full -z-10" />
      
      <Container>
        <motion.div
          variants={fadeIn("up", 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative rounded-[40px] border border-white/10 bg-white/5 p-12 md:p-24 overflow-hidden text-center backdrop-blur-sm"
        >
          {/* Animated Background Sparkle */}
          <motion.div
            animate={{ 
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-0 right-0 p-12 opacity-20"
          >
            <Sparkles className="w-32 h-32 text-primary" />
          </motion.div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
              Ready to Scale <br />
              <span className="text-muted-foreground">With Intelligence?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed">
              Join the modern brands using AI-driven systems to dominate their market and scale their impact.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Magnetic>
                <Link 
                  href="/contact" 
                  className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-full px-10 h-16 text-lg w-full sm:w-auto")}
                >
                  Let's Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link 
                  href="/portfolio" 
                  className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "rounded-full px-10 h-16 text-lg w-full sm:w-auto hover:bg-white/5 transition-colors")}
                >
                  View Our Work
                </Link>
              </Magnetic>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
