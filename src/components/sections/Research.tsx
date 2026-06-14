"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/effects/glass-card";
import { researchTopics, currentResearch } from "@/data/portfolio";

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
          {researchTopics.map((topic, index) => {
            const Icon = topic.icon;
            return (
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
                      <Icon className={topic.iconClass} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{topic.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {topic.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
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
              {/* Subtle gradient fill on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              {/* Spinning conic-gradient glow border on hover */}
              <div className="absolute inset-0 p-[1px] rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(255,122,0,0)_0%,rgba(255,122,0,0.5)_50%,rgba(255,122,0,0)_100%)]"></div>
              </div>

              <div className="relative p-8 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-3xl m-[1px] rounded-[15px]">
                {/* Title — larger, no icon */}
                <h4 className="text-2xl font-bold text-primary mb-5 leading-snug">{project.title}</h4>

                <ul className="space-y-3 mb-6">
                  {project.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex gap-3 text-base text-muted-foreground leading-relaxed">
                      <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-primary"></span>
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
