import React from "react";
import { footer } from "@/data/portfolio";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-background py-12 md:py-16">
      <div className="mx-auto px-4 md:px-8 max-w-[90vw]">
        {/* Centered name + tagline */}
        <div className="flex flex-col items-center gap-2 mb-12">
          <h3 className="text-xl font-bold tracking-tight">{footer.name}</h3>
          <p className="text-sm text-muted-foreground text-center">{footer.tagline}</p>
        </div>

        <div className="flex flex-col items-center justify-center border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {footer.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
