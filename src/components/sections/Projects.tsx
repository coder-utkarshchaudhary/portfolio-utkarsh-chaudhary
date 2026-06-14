"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa6";
import Link from "next/link";

const projects = [
  {
    title: "Outsource AI",
    description:
      "An autonomous agentic AI powered virtual marketing department that runs in the cloud and manages all marketing needs for a growing business. Focus on the product while Outsource focuses on bringing it to your users. Outsource plans, executes and analyses campaigns across platforms to ensure a robust and always improving marketing team that you can trust.",
    tags: ["PydanticAI", "Ollama", "Gemini", "FastAPI", "Redis", "PlayWright", "Supabase", "Next.js"],
    github: "https://github.com/coder-utkarshchaudhary/outsource-ai-backend",
  },
  {
    title: "GTM Strategy Optimiser",
    description:
      "An RL environment that simulates Go-To-Market (GTM) strategy optimization for product launches. Agents learn to allocate marketing budgets, target customer segments, craft messaging, run experiments, and adjust pricing to maximize revenue under uncertainty.",
    tags: ["GPT", "OpenEnv", "FastAPI", "HuggingFace", "Docker"],
    github: "https://github.com/coder-utkarshchaudhary/gtm-strategy-optimiser",
  },
  {
    title: "Pattern Proof",
    description:
      "An automated dark-pattern audit platform that analyzes websites against the Mathur Taxonomy using static analysis, dynamic exploration, state-transition reasoning, network inspection, and evidence-backed reporting.",
    tags: ["PydanticAI", "Ollama", "Claude", "Ultralytics YOLO", "FastAPI", "Redis", "Kafka", "PlayWright", "BeautifulSoap", "Supabase", "Docker", "Docker-Compose"],
    github: "https://github.com/coder-utkarshchaudhary/pattern-proof",
  },
  {
    title: "VORTEX",
    description:
      "AI powered operational management system for ITBP to enhance national security via intelligent border surveillance, patrolling, threat detection and optimised AI-human communication via detailed report generation.",
    tags: ["Pytorch", "Pix2Pix Upsample GANs", "VAEs", "Ultralytics YOLO", "Optical Flow", "Ant Colony Optimisation", "Aerial Imaging"],
    github: "https://github.com/coder-utkarshchaudhary/VORTEX",
  },
  {
    title: "AdWise",
    description:
      "Customised implementation of Fine Grained Adaptive Bidding with Twin Delayed Deep Deterministic policy to maximise RoI for Demand Side Platforms. Developed an RL powered solution with heavy compute constraints like 5ms time and 512KB space.",
    tags: ["Reinforcement Learning", "Deep-Q RL", "Systems Engineering", "GBMs", "XGBoost", "Random Forests", "Feature Engineering"],
    github: "https://github.com/coder-utkarshchaudhary/An-RL-powered-optimisation-of-RTB-systems",
  },
  {
    title: "LunarSpectra",
    description:
      "A CNN and Variational Deep Embeddings ensemble powered system for mineral detection and identification on the lunar surface using hyperspectral images captured by ISRO's Chandrayaan-2 IIRS camera. Processes the relation between wavelength vs reflectance spectra across 256 channels and produces a 98% accurate mineral identity.",
    tags: ["Pytorch", "CNN", "VAEs", "Hyperspectral Images", "Astronomy"],
    github: "https://github.com/coder-utkarshchaudhary/LunarSpectra-Mineral-Clusters-and-Composition-Mapper",
  },
  {
    title: "CheckMeUp",
    description: "A token based appointment system for Indian clinics.",
    tags: ["Software Engineering"],
    github: "https://github.com/coder-utkarshchaudhary/checkmeup",
    wip: true,
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background glow lines */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="absolute top-3/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-primary to-transparent"></div>
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-gradient-to-b from-transparent via-primary to-transparent"></div>
      </div>

      <div className="mx-auto px-4 md:px-8 max-w-[90vw] relative z-10">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-border shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-500"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <div className="absolute inset-0 p-[1px] rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(255,122,0,0)_0%,rgba(255,122,0,0.5)_50%,rgba(255,122,0,0)_100%)]"></div>
              </div>

              <div className="relative h-full p-8 flex flex-col z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-3xl m-[1px] rounded-[15px]">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-primary">
                    {project.title}
                    {project.wip && (
                      <span className="ml-2 text-xs font-medium text-muted-foreground bg-secondary px-2 py-0.5 rounded-full align-middle">
                        Under Development
                      </span>
                    )}
                  </h3>
                  <Link
                    href={project.github}
                    target="_blank"
                    className="p-2 bg-secondary rounded-full hover:bg-primary/20 hover:text-primary transition-colors shrink-0 ml-2"
                  >
                    <FaGithub className="w-5 h-5" />
                  </Link>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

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
