"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/effects/glass-card";
import { Code2, Brain, Server, Cloud } from "lucide-react";

const categories = [
  {
    title: "Programming Languages",
    icon: <Code2 className="w-6 h-6" />,
    skills: ["Python", "Java", "C++", "TypeScript", "SQL"],
  },
  {
    title: "AI & ML",
    icon: <Brain className="w-6 h-6" />,
    skills: [
      "PyTorch", "Scikit-Learn", "OpenCV", "LangGraph", "CrewAI",
      "Transformers & ViT", "Autoencoders", "Diffusion", "GANs", "VAEs",
      "LLMs", "RAGs", "Agents", "OpenAI Gym", "OpenEnv", "HuggingFace", "Neo4j",
    ],
  },
  {
    title: "Development",
    icon: <Server className="w-6 h-6" />,
    skills: ["Tailwind CSS", "Next.js", "Node.js", "FastAPI", "MongoDB", "PostgreSQL", "Redis"],
  },
  {
    title: "DevOps",
    icon: <Cloud className="w-6 h-6" />,
    skills: ["Docker", "Kubernetes", "Ansible", "Terraform", "Amazon Web Services", "Google Cloud Platform"],
  },
];

export const Expertise = () => {
  return (
    <section id="expertise" className="py-24 md:py-32 bg-slate-50/50 dark:bg-black/20">
      <div className="mx-auto px-4 md:px-8 max-w-[90vw]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Technical <span className="text-primary">Expertise</span>
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm font-medium rounded-md bg-secondary text-secondary-foreground border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
