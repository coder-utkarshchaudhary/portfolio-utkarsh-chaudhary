"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/effects/glass-card";
import { ExternalLink, Brain, Target, BookOpen } from "lucide-react";
import Link from "next/link";

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side: Bio & Focus */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg dark:prose-invert"
            >
              <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
                I am an AI Engineer and Applied Scientist passionate about building
                intelligent, robust systems. My journey involves deep diving into
                complex mathematical models and translating them into scalable,
                production-ready applications.
              </p>
              <br></br>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Currently, my core focus revolves around algorithmic trading, 
                optimizing reinforcement learning pipelines, and multimodal 
                agents. I am actively building PatternProof, an agentic system for detection and auiting of Dark Patterns as per the DPDP and CCPA Guidelines 2023.<br></br>{" "}
                <Link
                  href="https://github.com/coder-utkarshchaudhary/patternproof-mvp"
                  target="_blank"
                  className="inline-flex items-center text-primary hover:underline font-medium"
                >
                  Check here <ExternalLink className="ml-1 h-4 w-4" />
                </Link>
              </p>
              <br></br>
              <p className="text-lg leading-relaxed text-muted-foreground">
                My philosophy is simple: bridge the gap between state-of-the-art 
                research and practical engineering. Whether it's fine-tuning LLMs 
                or designing custom architectures, I aim for elegance and efficiency.
              </p>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pt-6"
            >
              <h3 className="text-3xl font-semibold mb-6 flex items-center gap-2">
                <BookOpen className="text-primary h-8 w-8" /> Education
              </h3>
              <div className="border-l-2 border-border pl-6 space-y-6">
                <div className="relative">
                  <div className="absolute -left-[33px] top-1 h-4 w-4 rounded-full bg-primary/20 border-2 border-primary"></div>
                  <h4 className="text-xl font-medium">B.Tech in Computer Science and Engineering</h4>
                  <p className="text-muted-foreground">Delhi Technological University (DTU)</p>
                  <p className="text-sm text-slate-500 mt-1">2023 — 2027</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[33px] top-1 h-4 w-4 rounded-full bg-primary/20 border-2 border-primary"></div>
                  <h4 className="text-xl font-medium">Class 12</h4>
                  <p className="text-muted-foreground">Vikas Bharati Public School</p>
                  <p className="text-sm text-slate-500 mt-1">2022 — 2023</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[33px] top-1 h-4 w-4 rounded-full bg-primary/20 border-2 border-primary"></div>
                  <h4 className="text-xl font-medium">Class 10</h4>
                  <p className="text-muted-foreground">Vikas Bharati Public School</p>
                  <p className="text-sm text-slate-500 mt-1">2020 — 2021</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Cards */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <GlassCard className="h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Core Interests</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center text-muted-foreground">
                    <span className="h-1.5 w-1.5 bg-primary rounded-full mr-3"></span>
                    Computer Vision
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <span className="h-1.5 w-1.5 bg-primary rounded-full mr-3"></span>
                    Data Science, Analysis and Visualisation
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <span className="h-1.5 w-1.5 bg-primary rounded-full mr-3"></span>
                    Natural Language Processing and Agentic AI
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <span className="h-1.5 w-1.5 bg-primary rounded-full mr-3"></span>
                    Quantitative Finance & Algorithmic Trading
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <span className="h-1.5 w-1.5 bg-primary rounded-full mr-3"></span>
                    Reinforcement Learning
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <span className="h-1.5 w-1.5 bg-primary rounded-full mr-3"></span>
                    Diffusion and Generative models
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <span className="h-1.5 w-1.5 bg-primary rounded-full mr-3"></span>
                    Scalable Backend Architecture
                  </li>
                </ul>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 }}
            >
              <GlassCard>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Learning Goals</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Diffusion Models", "IaaC", "CUDA Programming", "Advanced Optimization Algorithms", "Stochastic Calculus", "Advanced Probability and Statistics", "Manifolds", "Variational Inference"].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full border border-border">
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
