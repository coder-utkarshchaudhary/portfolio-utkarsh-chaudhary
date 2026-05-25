"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AuroraBackground } from "@/components/effects/aurora-background";
import Image from "next/image";
import Link from "next/link";

const subtitles = [
  "AI Engineer",
  "Applied Scientist",
  "Quant Research Enthusiast",
  "Reinforcement Learning Researcher",
  "Builder of Intelligent Systems",
];

export const Hero = () => {
  const [subtitleIndex, setSubtitleIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % subtitles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative w-full overflow-hidden">
      <AuroraBackground className="px-4 md:px-8">
        <div className="container mx-auto max-w-7xl pt-24 md:pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
            {/* Left Side: Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col space-y-8 z-10"
            >
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium backdrop-blur-md dark:bg-white/10"
                >
                  <span className="flex h-2 w-2 rounded-full bg-yellow-500 mr-2 animate-pulse"></span>
                  Busy at Amazon
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Utkarsh <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">
                    Chaudhary
                  </span>
                </h1>
                <div className="h-8 md:h-10 mt-2">
                  <motion.p
                    key={subtitleIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-xl md:text-2xl font-medium text-slate-600 dark:text-slate-300"
                  >
                    {subtitles[subtitleIndex]}
                  </motion.p>
                </div>
              </div>

              <p className="max-w-xl text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                I build intelligent systems focusing on reinforcement learning,
                quantitative finance, and multimodal AI. Currently an Applied
                Scientist Intern.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="#projects" className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-full font-semibold shadow-lg shadow-primary/25")}>
                  View My Work <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                
                <div className="flex items-center gap-2 ml-4">
                  <Link href="https://github.com/coder-utkarshchaudhary" target="_blank" className="p-2 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                    <FaGithub className="h-5 w-5" />
                  </Link>
                  <Link href="https://www.linkedin.com/in/utkarsh-chaudhary-732391239/" target="_blank" className="p-2 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                    <FaLinkedin className="h-5 w-5" />
                  </Link>
                  <Link href="mailto:your.email@example.com" className="p-2 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                    <Mail className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Image with glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative hidden lg:flex justify-center items-center z-10"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full mix-blend-screen animate-pulse-slow"></div>
              
              <div className="relative w-72 h-96 md:w-[400px] md:h-[500px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl backdrop-blur-sm group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent z-10 pointer-events-none"></div>
                {/* Fallback pattern in case image is missing */}
                <div className="absolute inset-0 bg-slate-200 dark:bg-zinc-800 flex items-center justify-center">
                  <span className="text-slate-400 dark:text-zinc-500 font-mono text-sm tracking-widest uppercase">System Online</span>
                </div>
                {/* User will place profile.jpg in public folder */}
                <img
                  src="/profile.jpg"
                  alt="Utkarsh Chaudhary"
                  className="relative z-0 object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 opacity-90 group-hover:opacity-100 scale-105 group-hover:scale-100"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </AuroraBackground>
    </section>
  );
};
