"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { RichText } from "@/lib/rich-text";
import { experiences } from "@/data/portfolio";

export const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section id="experience" className="py-24 md:py-32 bg-slate-50/50 dark:bg-black/20">
      <div className="mx-auto px-4 md:px-8 max-w-[90vw]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Professional <span className="text-primary">Experience</span>
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full"></div>
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Vertical line — left-aligned on all screen sizes */}
          <div className="absolute left-[27px] top-0 bottom-0 w-[2px] bg-border">
            <motion.div
              className="w-full bg-gradient-to-b from-primary via-orange-400 to-transparent origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-12 md:space-y-20">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-[27px] top-6 w-5 h-5 rounded-full bg-background border-4 border-primary z-10 -translate-x-1/2 shadow-[0_0_15px_rgba(255,122,0,0.5)]" />

                {/* Card — full width, offset right of the line */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="pl-16 md:pl-20"
                >
                  <div className="group relative bg-white dark:bg-zinc-900/50 backdrop-blur-xl border border-border p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />

                    <h3 className="text-2xl font-bold text-foreground mb-1">{exp.role}</h3>

                    <div className="flex flex-wrap items-center gap-3 text-lg font-medium text-primary mb-4">
                      <Briefcase className="w-5 h-5" />
                      {exp.company}
                      <span className="text-muted-foreground text-sm font-normal px-2 py-0.5 rounded-full bg-secondary">
                        {exp.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> {exp.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> {exp.location}
                      </span>
                    </div>

                    <ul className="space-y-3 text-muted-foreground leading-relaxed text-base">
                      {exp.bullets.map((bullet, bi) => (
                        <li key={bi} className="flex gap-3">
                          <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-foreground" />
                          <span><RichText text={bullet} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
