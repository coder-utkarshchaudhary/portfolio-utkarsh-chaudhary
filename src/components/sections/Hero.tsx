"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AuroraBackground } from "@/components/effects/aurora-background";
import Link from "next/link";
import { hero } from "@/data/portfolio";

// ─── Typewriter hook ──────────────────────────────────────────────────────────
// Cycles through `phrases` with type → pause → erase → next behaviour.

type Phase = "typing" | "pausing" | "erasing" | "waiting";

function useTypewriter(
  phrases: string[],
  typingSpeed = 55,
  erasingSpeed = 28,
  pauseMs = 1600,
) {
  const [state, setState] = React.useState<{
    phraseIndex: number;
    charIndex: number;
    phase: Phase;
    displayText: string;
  }>({ phraseIndex: 0, charIndex: 0, phase: "typing", displayText: "" });

  React.useEffect(() => {
    const { phraseIndex, charIndex, phase } = state;
    const phrase = phrases[phraseIndex];

    const delay =
      phase === "typing"  ? typingSpeed  :
      phase === "erasing" ? erasingSpeed :
      phase === "pausing" ? pauseMs      : 200;

    const handle = setTimeout(() => {
      if (phase === "typing") {
        if (charIndex < phrase.length) {
          setState((s) => ({
            ...s,
            charIndex: s.charIndex + 1,
            displayText: phrase.slice(0, s.charIndex + 1),
          }));
        } else {
          setState((s) => ({ ...s, phase: "pausing" }));
        }
      } else if (phase === "pausing") {
        setState((s) => ({ ...s, phase: "erasing" }));
      } else if (phase === "erasing") {
        if (charIndex > 0) {
          setState((s) => ({
            ...s,
            charIndex: s.charIndex - 1,
            displayText: phrase.slice(0, s.charIndex - 1),
          }));
        } else {
          setState((s) => ({ ...s, phase: "waiting" }));
        }
      } else {
        // waiting → advance to next phrase
        setState((s) => ({
          phraseIndex: (s.phraseIndex + 1) % phrases.length,
          charIndex: 0,
          phase: "typing",
          displayText: "",
        }));
      }
    }, delay);

    return () => clearTimeout(handle);
  }, [state, phrases, typingSpeed, erasingSpeed, pauseMs]);

  return state.displayText;
}

// ─── Component ────────────────────────────────────────────────────────────────

export const Hero = () => {
  const displayText = useTypewriter(hero.sublines);

  return (
    <section id="hero" className="relative w-full overflow-hidden">
      <AuroraBackground>
        {/* w-full ensures this container matches every other section's width */}
        <div className="mx-auto px-4 md:px-8 max-w-[90vw] w-full pt-24 md:pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">

            {/* Left Side: Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col space-y-8 z-10"
            >
              <div className="space-y-4">
                {/* Status badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium backdrop-blur-md dark:bg-white/10 text-yellow-500"
                >
                  <span className="flex h-2 w-2 rounded-full bg-yellow-500 mr-2 animate-pulse"></span>
                  {hero.statusLabel}
                </motion.div>

                {/* Name */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {hero.greeting} <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">
                    {hero.surname}
                  </span>
                </h1>

                {/* Typewriter subtitle — fixed height prevents layout shift */}
                <div className="h-8 md:h-10 mt-2 overflow-hidden">
                  <p className="text-xl md:text-2xl font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {displayText}
                    <span className="ml-0.5 inline-block w-[2px] h-[1.1em] bg-slate-600 dark:bg-slate-300 align-middle animate-cursor-blink" />
                  </p>
                </div>
              </div>

              {/* Bio */}
              <p className="max-w-xl text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                {hero.bio}
              </p>

              {/* CTA */}
              <div className="flex flex-col gap-4">
                <div>
                  <Link
                    href="#projects"
                    className={cn(
                      buttonVariants({ variant: "default", size: "lg" }),
                      "rounded-full font-semibold shadow-lg shadow-primary/25 w-fit",
                    )}
                  >
                    View My Work <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
                
                {/* Social links — below the CTA button */}
                <div className="flex items-center gap-2 flex-wrap">
                  {hero.socials.map(({ label, icon: Icon, url }) => (
                    <Link
                      key={label}
                      href={url}
                      {...(url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                      className="p-3 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                      aria-label={label}
                    >
                      <Icon className="h-7 w-7 text-black dark:text-white" />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Side: Profile image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative hidden lg:flex justify-center items-center z-10"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full mix-blend-screen animate-pulse-slow"></div>
              <div className="relative w-72 h-96 md:w-[550px] md:h-[750px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl backdrop-blur-sm group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent z-10 pointer-events-none"></div>
                <img
                  src="/ghibli pfp.jpeg"
                  alt="Utkarsh Chaudhary"
                  className="relative z-0 object-cover w-full h-full"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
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
