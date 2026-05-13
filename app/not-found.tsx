"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { Button, buttonVariants } from "@/components/ui/button";
import { fadeIn } from "@/lib/motion";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center relative overflow-hidden">
      {/* Glitchy Background Glow */}
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.3, 0.1, 0.2, 0.1],
          scale: [1, 1.1, 0.95, 1.05, 1] 
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full -z-10" 
      />

      <Container>
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-[32px] bg-zinc-900 border border-white/10 mb-12"
          >
            <Sparkles className="w-10 h-10 text-primary animate-pulse" />
          </motion.div>
          
          <motion.h1 
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
            className="text-8xl md:text-9xl font-black tracking-tighter mb-4"
          >
            404
          </motion.h1>
          
          <motion.h2 
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            animate="show"
            className="text-2xl md:text-4xl font-bold mb-8 tracking-tight"
          >
            Intelligence <span className="text-muted-foreground italic font-serif">Misplaced.</span>
          </motion.h2>
          
          <motion.p 
            variants={fadeIn("up", 0.6)}
            initial="hidden"
            animate="show"
            className="text-muted-foreground text-lg max-w-md mx-auto mb-12 leading-relaxed"
          >
            The coordinate you are searching for does not exist within our recursive growth model. Let's return to the core.
          </motion.p>
          
          <motion.div
            variants={fadeIn("up", 0.8)}
            initial="hidden"
            animate="show"
          >
            <Link 
              href="/" 
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-full px-12 h-16 text-lg shadow-[0_0_30px_rgba(124,58,237,0.3)]")}
            >
              Return to Core
            </Link>
          </motion.div>
        </div>
      </Container>

      {/* Background Large Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-black text-white/[0.01] select-none pointer-events-none uppercase tracking-tighter leading-none">
        Lost
      </div>
    </main>
  );
}
