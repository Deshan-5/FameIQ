"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/typography/section-heading";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "EcoStream AI",
    category: "Automation & Strategy",
    metrics: "+340% Reach",
    image: "bg-zinc-800",
    size: "large",
  },
  {
    title: "Nova SaaS",
    category: "Web Experience",
    metrics: "2.7x Engagement",
    image: "bg-zinc-700",
    size: "small",
  },
  {
    title: "Lumina Labs",
    category: "Growth Scaling",
    metrics: "-40% Costs",
    image: "bg-zinc-900",
    size: "small",
  },
  {
    title: "Nexus Digital",
    category: "AI Integration",
    metrics: "5.2x ROI",
    image: "bg-zinc-800",
    size: "medium",
  },
];

export function CaseStudies() {
  return (
    <section className="py-24">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <SectionHeading subtitle="Portfolio" align="left" className="mb-0">
            Selected <br />
            <span className="text-muted-foreground">Impact Stories</span>
          </SectionHeading>
          <Link 
            href="/portfolio" 
            className="group flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors mb-4"
          >
            Explore All Projects <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-6 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={fadeIn("up", index * 0.1)}
              className={cn(
                "group relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/5] md:aspect-auto",
                project.size === "large" ? "md:col-span-4 md:h-[600px]" : 
                project.size === "medium" ? "md:col-span-3 md:h-[400px]" : 
                "md:col-span-2 md:h-[400px]"
              )}
            >
              {/* Image Placeholder */}
              <div className={cn("absolute inset-0 transition-transform duration-700 group-hover:scale-110", project.image)} />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex justify-between items-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold">{project.title}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl md:text-4xl font-bold text-white tracking-tighter block mb-1">
                      {project.metrics}
                    </span>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                      Measurable Result
                    </p>
                  </div>
                </div>
                
                {/* Hover Reveal Button */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                   <div className="w-full h-px bg-white/20 mb-6" />
                   <button className="text-sm font-semibold flex items-center gap-2 group/btn">
                     View Case Study <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
