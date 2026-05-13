"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MaskedTextProps {
  children: string;
  className?: string;
  delay?: number;
}

export function MaskedText({ children, className, delay = 0 }: MaskedTextProps) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
          delay: delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={cn("block", className)}
      >
        {children}
      </motion.div>
    </div>
  );
}
