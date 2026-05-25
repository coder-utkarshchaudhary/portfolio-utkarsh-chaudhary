"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/effects/glass-card";
import { Network, Atom, BarChart4, Cpu, Bot, Eye, Box, Search } from "lucide-react";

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
    title: "Quantitative Finance",
    description: "Applying deep learning and stochastic calculus to model market microstructure and optimize algorithmic trading strategies.",
    icon: <BarChart4 className="w-8 h-8" />,
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "Agentic Systems",
    description: "Building autonomous agents capable of reasoning, tool use, and long-horizon planning in dynamic environments.",
    icon: <Bot className="w-8 h-8" />,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Multimodal AI",
    description: "Fusing vision, text, and audio modalities to create unified architectures capable of holistic understanding.",
    icon: <Cpu className="w-8 h-8" />,
    color: "from-red-500 to-rose-500",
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
  {
    title: "RAG Systems",
    description: "Optimizing retrieval pipelines, semantic chunking, and vector search to reduce hallucination in LLMs.",
    icon: <Search className="w-8 h-8" />,
    color: "from-yellow-500 to-orange-500",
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

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
      </div>
    </section>
  );
};
