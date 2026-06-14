"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

/**
 * Renders a string that may contain:
 *   [[phrase]]          → <span className="font-bold text-primary"> (orange highlight)
 *   [[link text|url]]   → <Link> with trailing ExternalLink icon
 *   **text**            → <strong> (plain bold, no colour)
 *   everything else     → plain text
 *
 * Markers may appear back-to-back; empty string tokens between them are harmless.
 */
export function RichText({ text }: { text: string }) {
  // Capturing group keeps delimiters in the resulting array
  const tokens = text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g);

  return (
    <>
      {tokens.map((token, i) => {
        // [[text|url]] — link
        const linkMatch = token.match(/^\[\[(.+)\|(.+)\]\]$/);
        if (linkMatch) {
          const [, label, href] = linkMatch;
          return (
            <Link
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-primary hover:underline font-medium"
            >
              {label}
              <ExternalLink className="ml-1 h-4 w-4" />
            </Link>
          );
        }

        // [[phrase]] — orange bold highlight
        const highlightMatch = token.match(/^\[\[([^\]]+)\]\]$/);
        if (highlightMatch) {
          return (
            <span key={i} className="font-bold text-primary">
              {highlightMatch[1]}
            </span>
          );
        }

        // **text** — plain bold
        const boldMatch = token.match(/^\*\*([^*]+)\*\*$/);
        if (boldMatch) {
          return <strong key={i}>{boldMatch[1]}</strong>;
        }

        // Plain text (includes empty strings from back-to-back markers)
        return token ? <React.Fragment key={i}>{token}</React.Fragment> : null;
      })}
    </>
  );
}
