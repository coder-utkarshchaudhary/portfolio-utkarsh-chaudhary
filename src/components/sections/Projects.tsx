"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Link from "next/link";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "PatternProof",
    description: "Automated mathematical proof verification system leveraging neuro-symbolic AI to validate complex theorems step-by-step.",
    tags: ["LLMs", "Neuro-symbolic AI", "Python", "Theorem Proving"],
    github: "https://github.com/coder-utkarshchaudhary/patternproof-mvp",
    colSpan: "col-span-1 md:col-span-2 lg:col-span-2",
    featured: true,
  },
  {
    title: "Outsource AI",
    description: "Intelligent platform automating software outsourcing processes using multi-agent workflows and autonomous requirements engineering.",
    tags: ["Multi-Agent Systems", "LangChain", "Next.js"],
    github: "https://github.com/coder-utkarshchaudhary/outsource-ai-backend",
    colSpan: "col-span-1 md:col-span-1 lg:col-span-1",
  },
  {
    title: "GTM Strategy Optimiser",
    description: "Data-driven tool that models go-to-market strategies using reinforcement learning to maximize market penetration and ROI.",
    tags: ["RL", "Data Science", "Optimization"],
    github: "https://github.com/coder-utkarshchaudhary/gtm-strategy-optimiser",
    colSpan: "col-span-1 md:col-span-1 lg:col-span-1",
  },
  {
    title: "VORTEX",
    description: "Advanced analytics engine for real-time visualization of geospatial anomalies using scalable cloud infrastructure.",
    tags: ["Geospatial AI", "Cloud", "Real-time Analytics"],
    github: "https://github.com/coder-utkarshchaudhary/VORTEX",
    colSpan: "col-span-1 md:col-span-2 lg:col-span-1",
  },
  {
    title: "RL-Powered RTB",
    description: "An RL-powered optimization framework for Real-Time Bidding (RTB) systems in programmatic advertising environments.",
    tags: ["Reinforcement Learning", "RTB", "Optimization"],
    github: "https://github.com/coder-utkarshchaudhary/An-RL-powered-optimisation-of-RTB-systems",
    colSpan: "col-span-1 md:col-span-1 lg:col-span-2",
  },
  {
    title: "LunarSpectra",
    description: "Computer vision mapper for classifying lunar mineral clusters and composition from orbital spectroscopy data.",
    tags: ["Computer Vision", "Deep Learning", "Space AI"],
    github: "https://github.com/coder-utkarshchaudhary/LunarSpectra-Mineral-Clusters-and-Composition-Mapper",
    colSpan: "col-span-1 md:col-span-2 lg:col-span-2",
    featured: true,
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Selected <span className="text-primary">Projects</span>
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full"></div>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-border shadow-sm hover:shadow-xl transition-all duration-500",
                project.colSpan
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              {/* Animated gradient border on hover */}
              <div className="absolute inset-0 p-[1px] rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(255,122,0,0)_0%,rgba(255,122,0,0.5)_50%,rgba(255,122,0,0)_100%)]"></div>
              </div>

              <div className="relative h-full p-8 flex flex-col z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-3xl m-[1px] rounded-[15px]">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-secondary rounded-xl group-hover:bg-primary/10 transition-colors">
                    <ExternalLink className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={project.github}
                      target="_blank"
                      className="p-2 bg-secondary rounded-full hover:bg-primary/20 hover:text-primary transition-colors z-20"
                    >
                      <FaGithub className="w-5 h-5" />
                    </Link>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className={cn(
                    "font-bold mb-3 group-hover:text-primary transition-colors",
                    project.featured ? "text-2xl" : "text-xl"
                  )}>
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
