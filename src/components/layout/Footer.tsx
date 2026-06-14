import React from "react";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-background py-12 md:py-16">
      <div className="mx-auto px-4 md:px-8 max-w-[90vw]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <h3 className="text-xl font-bold tracking-tight">
              Utkarsh Chaudhary
            </h3>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              AI Engineer • Applied Scientist • Quant Research Enthusiast
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Utkarsh Chaudhary. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
