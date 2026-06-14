"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/effects/glass-card";
import { Brain, Target, BookOpen } from "lucide-react";
import { RichText } from "@/lib/rich-text";
import { about } from "@/data/portfolio";

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="mx-auto px-4 md:px-8 max-w-[90vw]">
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
              className="space-y-6"
            >
              {about.bio.map((paragraph, i) => (
                <p key={i} className={`${i === 0 ? "text-lg md:text-xl" : "text-lg"} leading-relaxed text-muted-foreground`}>
                  <RichText text={paragraph} />
                </p>
              ))}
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
                {about.education.map((entry, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[33px] top-1 h-4 w-4 rounded-full bg-primary/20 border-2 border-primary"></div>
                    <h4 className="text-xl font-medium">{entry.degree}</h4>
                    <p className="text-muted-foreground">{entry.institution}</p>
                    <p className="text-sm text-slate-500 mt-1">{entry.period}</p>
                  </div>
                ))}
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
                  {about.coreInterests.map((interest) => (
                    <li key={interest} className="flex items-center text-muted-foreground">
                      <span className="h-1.5 w-1.5 bg-primary rounded-full mr-3"></span>
                      {interest}
                    </li>
                  ))}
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
                  {about.learningGoals.map((goal) => (
                    <span
                      key={goal}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full border border-border"
                    >
                      {goal}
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
