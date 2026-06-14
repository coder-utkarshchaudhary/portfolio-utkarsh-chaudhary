"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Applied AI-ML and Backend Engineer",
    company: "Wanderlust",
    type: "Freelance",
    date: "March 2025 - April 2026",
    location: "Remote",
    description: (
      <>
        <ul>
          <li>Engineered a GPU-Pytorch based producer-consumer pipeline for real-time soccer analysis for NHK Japan. Achieved <span className="font-bold text-primary">22 FPS output</span> with <span className="font-bold text-primary">98%</span> player-ball detection accuracy, processing <span className="font-bold text-primary">50,000+ frames</span>. Scaled the API to 20,000 concurrent users.</li>
        {/* Designed and implemented an intelligent travel recommendation engine leveraging{" "}
        <span className="font-bold text-primary">Large Language Models (LLMs)</span> and{" "}
        <span className="font-bold text-primary">Retrieval-Augmented Generation (RAG)</span>.  */}
        <br></br>
        <li>Designed a VLM driven poster generation workflow with IP-safe masking and critic-actor workflows for DMM-CCG Japan. Reduced <span className="font-bold text-primary">IP violation edits to less than 0.5% of image area</span>, boosted layout generation aesthetic by 40% compared to existing automations. <span className="font-bold text-primary">Reduced manual work by 90%.</span></li> 
        Integrated vector databases for semantic search capabilities across thousands of global destinations.
        </ul>
      </>
    ),
  },
  {
    role: "AI Engineer Intern",
    company: "Matiks",
    type: "Internship",
    date: "May 2023 - Aug 2023",
    location: "On-site",
    description: (
      <>
        Developed automated data extraction pipelines using computer vision models, achieving{" "}
        <span className="font-bold text-primary">98% accuracy</span> in unstructured document parsing. 
        Optimized deep learning model inference times by <span className="font-bold text-primary">2.5x</span> 
        using ONNX and TensorRT, enabling real-time processing of high-resolution image streams.
      </>
    ),
  },
];

export const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section id="experience" className="py-24 md:py-32 bg-slate-50/50 dark:bg-black/20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Professional <span className="text-primary">Experience</span>
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto md:mx-0"></div>
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[2px] bg-border hidden md:block">
            <motion.div 
              className="w-full bg-gradient-to-b from-primary via-orange-400 to-transparent origin-top"
              style={{ height: lineHeight }}
            />
          </div>
          <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-border md:hidden block">
            <motion.div 
              className="w-full bg-gradient-to-b from-primary via-orange-400 to-transparent origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-12 md:space-y-24">
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                } gap-8 md:gap-16`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[11px] md:left-1/2 top-6 md:top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-background border-4 border-primary z-10 hidden md:block shadow-[0_0_15px_rgba(255,122,0,0.5)]"></div>
                
                <div className="absolute left-[11px] top-6 w-5 h-5 rounded-full bg-background border-4 border-primary z-10 md:hidden shadow-[0_0_15px_rgba(255,122,0,0.5)]"></div>

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                    index % 2 === 0 ? "md:pl-16 text-left" : "md:pr-16 md:text-right"
                  }`}
                >
                  <div className="group relative bg-white dark:bg-zinc-900/50 backdrop-blur-xl border border-border p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none"></div>
                    
                    <h3 className="text-2xl font-bold text-foreground mb-1">{exp.role}</h3>
                    <div className={`flex flex-wrap items-center gap-3 text-lg font-medium text-primary mb-4 ${
                      index % 2 !== 0 ? "md:justify-end" : ""
                    }`}>
                      <Briefcase className="w-5 h-5" />
                      {exp.company}
                      <span className="text-muted-foreground text-sm font-normal px-2 py-0.5 rounded-full bg-secondary">
                        {exp.type}
                      </span>
                    </div>

                    <div className={`flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6 ${
                      index % 2 !== 0 ? "md:justify-end" : ""
                    }`}>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> {exp.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> {exp.location}
                      </span>
                    </div>

                    <p className="text-muted-foreground leading-relaxed text-base">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
                
                {/* Spacer for the other side */}
                <div className="hidden md:block w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
