"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const M = ({ children }: { children: React.ReactNode }) => (
  <span className="font-bold text-primary">{children}</span>
);

const experiences = [
  {
    role: "Applied AI-ML and Backend Engineer",
    company: "Wanderlust",
    type: "Freelance",
    date: "March 2025 – April 2026",
    location: "Hybrid · Tokyo, Japan",
    bullets: [
      <>
        <strong>DMM-CCG:</strong> Engineered an agentic workflow powered by <M>Gemini 3</M> and <M>GPT-4o</M> for IP-safe poster generation. Applied IP masking and ControlNet conditioning; used critic-actor validation to reduce IP violations by <M>98%</M> and raise critic precision to <M>97%</M>. Improved generation throughput by <M>40%</M> via token caching and automated <M>90%</M> of manual generation.
      </>,
      <>
        <strong>NHK Japan:</strong> Engineered a realtime detection and analysis producer–consumer pipeline for soccer analytics. Fine-tuned YOLO models and combined YOLO, ByteTrack and AlphaPose; achieved <M>22 FPS</M> output, <M>97%</M> detection accuracy and sub-<M>3 second</M> latency. Scaled to <M>50K+</M> frames processed daily.
      </>,
      <>
        <strong>Image Magic Japan:</strong> Developed algorithms for colour counting, outpainting and upscaling of <M>8K × 8K</M> images using image tiling, caching and multiprocessing. Engineered high-performance APIs via GPU sharding, proxy servers and key-based jobs — achieving <M>87%</M> latency reduction, <M>96%</M> performance increase and scaling concurrency to <M>200+</M> req/min with <M>&lt;3%</M> API fault rate.
      </>,
      <>
        <strong>Nisshin Oillio:</strong> Developed LSTM-based demand forecasting models with <M>7.26%</M> mean deviation on a dataset of <M>1M</M> rows and <M>1,500</M> features. Applied feature selection, engineering, correlation analysis and transformations, improving predictive accuracy by <M>56%</M> over ARIMA baselines.
      </>,
      <>
        <strong>GMR:</strong> Developed a LiDAR-to-mesh generation pipeline using DBSCAN for point-cloud segmentation and a weighted cloth-drop + surface-revolving algorithm inspired by Poisson approximations and Blender physics. Delivered <M>98%</M> geometric fidelity (Level of Design = <M>2.5</M>) and <M>2.3×</M> faster reconstruction than prior systems.
      </>,
    ],
  },
  {
    role: "AI Engineer Intern",
    company: "Matiks",
    type: "Internship",
    date: "May 2023 – Aug 2023",
    location: "Remote · Bengaluru, India",
    bullets: [
      <>Developed a pipeline to automate aptitude and quant question generation using multi-LLM pipelines.</>,
      <>Reduced LLM hallucinations by <M>99%</M> via validation and checks across the pipeline.</>,
      <>Optimised latency to <M>10 ms</M> for generation, manipulation and storage of 1 question.</>,
    ],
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
      <div className="mx-auto px-4 md:px-8 max-w-[90vw]">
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
                    <div
                      className={`flex flex-wrap items-center gap-3 text-lg font-medium text-primary mb-4 ${
                        index % 2 !== 0 ? "md:justify-end" : ""
                      }`}
                    >
                      <Briefcase className="w-5 h-5" />
                      {exp.company}
                      <span className="text-muted-foreground text-sm font-normal px-2 py-0.5 rounded-full bg-secondary">
                        {exp.type}
                      </span>
                    </div>

                    <div
                      className={`flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6 ${
                        index % 2 !== 0 ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> {exp.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> {exp.location}
                      </span>
                    </div>

                    <ul className={`space-y-3 text-muted-foreground leading-relaxed text-base ${index % 2 !== 0 ? "md:text-right" : ""}`}>
                      {exp.bullets.map((bullet, bi) => (
                        <li key={bi} className={`flex gap-3 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
                          <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-foreground"></span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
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
