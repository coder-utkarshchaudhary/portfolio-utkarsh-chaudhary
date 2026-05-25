import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-background py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <h3 className="text-xl font-bold tracking-tight">
              Utkarsh Chaudhary
            </h3>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              AI Engineer • Applied Scientist • Quant Research Enthusiast
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/coder-utkarshchaudhary"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            >
              <FaGithub className="w-5 h-5" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link
              href="https://www.linkedin.com/in/utkarsh-chaudhary-732391239/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            >
              <FaLinkedin className="w-5 h-5" />
              <span className="sr-only">LinkedIn</span>
            </Link>
            <Link
              href="mailto:your.email@example.com"
              className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span className="sr-only">Email</span>
            </Link>
          </div>
        </div>
        
        <div className="mt-12 flex flex-col items-center justify-center border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Utkarsh Chaudhary. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
