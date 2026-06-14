"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/effects/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Send, FileText, MapPin, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Link from "next/link";
import { contact } from "@/data/portfolio";

type Status = "idle" | "loading" | "success" | "error";

export const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="mx-auto px-4 md:px-8 max-w-[90vw]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left Side: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium backdrop-blur-md dark:bg-white/10 mb-6">
                <span className="flex h-2 w-2 rounded-full bg-yellow-500 mr-2 animate-pulse"></span>
                {contact.statusLabel}
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">{contact.headline}</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">{contact.blurb}</p>
            </div>

            <div className="space-y-6">
              <a href={`mailto:${contact.email}`} className="flex items-center gap-4 group">
                <div className="p-4 bg-secondary group-hover:bg-primary/20 rounded-2xl transition-colors duration-300">
                  <Mail className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Email</p>
                  <p className="text-lg font-semibold group-hover:text-primary transition-colors">{contact.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 group">
                <div className="p-4 bg-secondary rounded-2xl">
                  <MapPin className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Location</p>
                  <p className="text-lg font-semibold">{contact.location}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <Link href="https://github.com/coder-utkarshchaudhary" target="_blank" className="p-3 bg-secondary hover:bg-primary/20 hover:text-primary rounded-xl transition-all duration-300">
                <FaGithub className="w-6 h-6" />
              </Link>
              <Link href="https://www.linkedin.com/in/utkarsh-chaudhary-732391239/" target="_blank" className="p-3 bg-secondary hover:bg-primary/20 hover:text-primary rounded-xl transition-all duration-300">
                <FaLinkedin className="w-6 h-6" />
              </Link>
              <Link href="/resume.pdf" target="_blank" className="flex items-center gap-2 p-3 bg-secondary hover:bg-primary/20 hover:text-primary rounded-xl transition-all duration-300 font-medium">
                <FileText className="w-5 h-5" /> Resume
              </Link>
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-8 md:p-10">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                  <CheckCircle className="w-14 h-14 text-green-500" />
                  <h4 className="text-2xl font-bold">Message Sent!</h4>
                  <p className="text-muted-foreground">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                  <Button variant="outline" onClick={() => setStatus("idle")} className="mt-4">
                    Send Another
                  </Button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {status === "error" && (
                    <div className="flex items-center gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      Something went wrong. Please try again or email me directly.
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">Name</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      disabled={status === "loading"}
                      className="bg-background/50 border-white/10 dark:border-white/5 focus-visible:ring-primary h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={status === "loading"}
                      className="bg-background/50 border-white/10 dark:border-white/5 focus-visible:ring-primary h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell me about your project..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      disabled={status === "loading"}
                      className="min-h-[150px] bg-background/50 border-white/10 dark:border-white/5 focus-visible:ring-primary resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full h-12 text-lg font-semibold shadow-lg shadow-primary/20"
                    size="lg"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="mr-2 w-5 h-5 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send Message <Send className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
