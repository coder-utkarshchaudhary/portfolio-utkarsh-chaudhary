"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/effects/glass-card";
import { Network, Atom, Eye, Box } from "lucide-react";

const researchTopics = [
  {
    title: "Reinforcement Learning",
    description: "Exploring sample-efficient algorithms, offline RL, and multi-agent coordination for complex environments.",
    icon: <Network className="w-8 h-8" />,
    color: "from-orange-500 to-amber-500",
  },
  {
    title: "Diffusion Models",
    description: "Investigating controllable generation, latent space optimization, and accelerating inference for generative AI.",
    icon: <Atom className="w-8 h-8" />,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Computer Vision",
    description: "Developing robust architectures for object detection, segmentation, and feature extraction in resource-constrained settings.",
    icon: <Eye className="w-8 h-8" />,
    color: "from-indigo-500 to-blue-500",
  },
  {
    title: "3D Vision",
    description: "Researching Neural Radiance Fields (NeRFs) and 3D Gaussian Splatting for high-fidelity spatial reconstruction.",
    icon: <Box className="w-8 h-8" />,
    color: "from-fuchsia-500 to-purple-500",
  },
];

const currentResearch = [
  {
    title: "Diffusion Purification of Hyperspectral Images using a Physics-Informed VAE",
    bullets: [
      "Targets scientific hallucinations and sensor artifacts in hyperspectral astronomical data, specifically within the Chandrayaan-2 IIRS dataset.",
      "Introduces a dual-stream Physics-Informed Variational Autoencoder (PI-VAE) that structurally decouples spatial and spectral streams to preserve data integrity.",
      "Pairs the custom PI-VAE with Latent Diffusion Models to project corrupted sensor data back onto valid, physically sound spectral manifolds.",
      "Acts as an advanced denoising mechanism to correct saturation errors in lunar spectroscopy via diffusion purification.",
    ],
    tags: ["Diffusion Models", "VAE", "Hyperspectral Images"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "SmolLDM — Distilled from SoTA zero-1-to-3 for Efficient Self-Supervised 3D Scene Composition",
    bullets: [
      "Addresses compute and VRAM bottlenecks in single-image 3D generation by engineering a highly compressed, efficient Latent Diffusion Model.",
      "Distills a frozen teacher model using synthetic datasets and benchmarks aggressively against larger models like Zero-1-to-3.",
      "Integrates Latent Consistency Models into the pipeline to drastically reduce required inference steps, facilitating rapid 3D geometry hallucination.",
      "Plans constrained voxel fields and provable manifold isometry to guarantee robust out-of-distribution generalization.",
    ],
    tags: ["Diffusion Models", "Teacher-Student Distillation", "3D Vision"],
    color: "from-fuchsia-500 to-purple-500",
  },
];

export const Research = () => {
  return (
    <section id="research" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background animated lines */}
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
            Research <span className="text-primary">Interests</span>
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full"></div>
        </motion.div>

        {/* 4 topic cards in a single row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {researchTopics.map((topic, index) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="h-full group">
                <div className="relative mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-br ${topic.color} blur-[20px] opacity-20 group-hover:opacity-40 transition-opacity duration-500 rounded-full`}></div>
                  <div className={`relative inline-flex p-4 rounded-2xl bg-gradient-to-br ${topic.color} text-white shadow-lg`}>
                    {topic.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{topic.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {topic.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Current Research Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-10"
        >
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
            Current <span className="text-primary">Research</span>
          </h3>
          <div className="h-0.5 w-14 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentResearch.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-border shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <div className="absolute inset-0 p-[1px] rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(255,122,0,0)_0%,rgba(255,122,0,0.5)_50%,rgba(255,122,0,0)_100%)]"></div>
              </div>

              <div className="relative p-8 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-3xl m-[1px] rounded-[15px]">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${project.color} text-white shadow-lg mb-5`}>
                  <Atom className="w-6 h-6" />
                </div>

                <h4 className="text-lg font-bold text-primary mb-4">{project.title}</h4>

                <ul className="space-y-2 mb-6">
                  {project.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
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
