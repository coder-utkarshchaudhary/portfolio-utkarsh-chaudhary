"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { Spotlight } from "./spotlight";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glowColor?: string;
}

export const GlassCard = ({
  className,
  children,
  ...props
}: GlassCardProps) => {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl glass-card transition-all duration-300 hover:shadow-[0_8px_32px_0_rgba(255,122,0,0.15)]",
        className
      )}
      {...props}
    >
      <Spotlight className="h-full w-full p-6">
        {children}
      </Spotlight>
    </div>
  );
};
