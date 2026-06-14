"use client";

import React from "react";
import { motion } from "framer-motion";
import { Marquee } from "@/components/effects/marquee";
import { awards } from "@/data/portfolio";

export const Awards = () => {
  const row1 = awards.slice(0, Math.ceil(awards.length / 2));
  const row2 = awards.slice(Math.ceil(awards.length / 2));

  const AwardCard = ({ award }: { award: (typeof awards)[0] }) => {
    const Icon = award.icon;
    return (
      <div className="flex w-[350px] flex-col overflow-hidden rounded-xl border border-border bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm p-6 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 mx-4">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-white dark:bg-zinc-800 rounded-xl shadow-sm">
            <Icon className={award.iconClass} />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">{award.title}</h3>
            <p className="text-sm text-primary font-medium">{award.competition}</p>
          </div>
        </div>
        <p className="text-muted-foreground text-sm mt-auto">{award.project}</p>
      </div>
    );
  };

  return (
    <section id="awards" className="py-24 md:py-32 bg-slate-50/50 dark:bg-black/20 overflow-hidden">
      <div className="mx-auto px-4 md:px-8 max-w-[90vw] mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Recognition & <span className="text-primary">Awards</span>
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto"></div>
        </motion.div>
      </div>

      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
        <Marquee pauseOnHover className="[--duration:40s]">
          {row1.map((award, i) => (
            <AwardCard key={`row1-${i}`} award={award} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:40s] mt-8">
          {row2.map((award, i) => (
            <AwardCard key={`row2-${i}`} award={award} />
          ))}
        </Marquee>

        {/* Edge fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-slate-50 dark:from-black/20 to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-slate-50 dark:from-black/20 to-transparent"></div>
      </div>
    </section>
  );
};
