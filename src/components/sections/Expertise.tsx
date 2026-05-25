"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/effects/glass-card";
import { Brain, Code2, Database, Layout, Server, Cloud, Cpu, Network, LineChart } from "lucide-react";

const categories = [
  {
    title: "AI/ML",
    icon: <Brain className="w-6 h-6" />,
    skills: ["Scikit-Learn", "XGBoost", "LightGBM", "Pandas", "NumPy", "SciPy"],
  },
  {
    title: "Deep Learning",
    icon: <Network className="w-6 h-6" />,
    skills: ["PyTorch", "TensorFlow", "Keras", "JAX", "Transformers"],
  },
  {
    title: "Reinforcement Learning",
    icon: <Cpu className="w-6 h-6" />,
    skills: ["Ray RLlib", "Stable Baselines3", "Gymnasium", "Multi-Agent RL"],
  },
  {
    title: "LLM Systems",
    icon: <Code2 className="w-6 h-6" />,
    skills: ["LangChain", "LlamaIndex", "HuggingFace", "vLLM", "Ollama"],
  },
  {
    title: "Backend",
    icon: <Server className="w-6 h-6" />,
    skills: ["Python", "FastAPI", "Node.js", "Express", "Go", "C++"],
  },
  {
    title: "Frontend",
    icon: <Layout className="w-6 h-6" />,
    skills: ["React", "Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
  },
  {
    title: "Cloud & DevOps",
    icon: <Cloud className="w-6 h-6" />,
    skills: ["AWS (SageMaker, EC2, S3)", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    title: "Databases",
    icon: <Database className="w-6 h-6" />,
    skills: ["PostgreSQL", "MongoDB", "Redis", "Pinecone", "Milvus", "Weaviate"],
  },
  {
    title: "Research",
    icon: <LineChart className="w-6 h-6" />,
    skills: ["Paper Implementation", "Mathematical Proofs", "Latex", "Optimization"],
  },
];

export const Expertise = () => {
  return (
    <section id="expertise" className="py-24 md:py-32 bg-slate-50/50 dark:bg-black/20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm font-medium rounded-md bg-secondary text-secondary-foreground border border-border group-hover:border-primary/20 transition-colors"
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
