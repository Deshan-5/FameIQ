"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/typography/section-heading";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "EcoStream AI",
    category: "Automation & Strategy",
    metrics: "+340% Reach",
    image: "bg-zinc-800",
    description: "Developing a fully autonomous content engine that scaled organic reach across 4 platforms simultaneously.",
  },
  {
    title: "Nova SaaS",
    category: "Web Experience",
    metrics: "2.7x Engagement",
    image: "bg-zinc-700",
    description: "Re-architecting the user journey for a leading SaaS platform to maximize conversion and user retention.",
  },
  {
    title: "Lumina Labs",
    category: "Growth Scaling",
    metrics: "-40% Costs",
    image: "bg-zinc-900",
    description: "Implementing AI ops to streamline production workflows and reduce operational overhead by 40%.",
  },
  {
    title: "Nexus Digital",
    category: "AI Integration",
    metrics: "5.2x ROI",
    image: "bg-zinc-800",
    description: "Full-scale AI integration for a digital marketing firm, resulting in a 5.2x return on investment within 6 months.",
  },
  {
    title: "Aura Creative",
    category: "Brand Authority",
    metrics: "+120k Followers",
    image: "bg-zinc-700",
    description: "Strategic brand positioning and AI-assisted content strategy that grew a creative studio's following by 120k.",
  },
  {
    title: "Vertex Systems",
    category: "Enterprise AI",
    metrics: "99.9% Efficiency",
    image: "bg-zinc-900",
    description: "Building custom enterprise AI agents to handle complex data analysis and reporting tasks.",
  },
];

export default function PortfolioClient() {
  return (
    <main className="pt-32 pb-24">
      <Container>
        <SectionHeading subtitle="Works" align="left">
          Our Global <br />
          <span className="text-muted-foreground italic font-serif">Authority Archive.</span>
        </SectionHeading>

        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={fadeIn("up", index * 0.1)}
              className="group flex flex-col gap-6"
            >
              <div className="relative aspect-[16/10] rounded-[32px] overflow-hidden border border-white/10">
                <div className={cn("absolute inset-0 transition-transform duration-700 group-hover:scale-110", project.image)} />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute top-6 right-6">
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-2 px-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    {project.category}
                  </span>
                  <span className="text-sm font-black text-foreground">
                    {project.metrics}
                  </span>
                </div>
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </main>
  );
}
