"use client";

import { motion } from "framer-motion";
import { Eye, ArrowRight, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/content";
import SocialLinks from "./SocialLinks";

const roleIcons: Record<string, string> = {
  Filmmaker: "🎬",
  "Video Editor": "✂️",
  "Creative Director": "🎨",
  Cinematographer: "📷",
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background ambient effects */}
      <div className="absolute inset-0 bg-radial-amber" />
      <div className="absolute inset-0 bg-radial-green" />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(132,169,140,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(132,169,140,0.3) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="container-cinematic relative z-10 text-center py-20">
        {/* Role stack with icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-8"
        >
          {siteConfig.client.roles.map((role) => (
            <span
              key={role}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium border border-brand-border bg-[#162520]/80 text-brand-text-secondary"
            >
              <span>{roleIcons[role] || ""}</span>
              {role}
            </span>
          ))}
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-brand-text mb-6 leading-[1.05]"
        >
          DAVID{" "}
          <span className="text-gradient-amber">DAMASUS</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-lg md:text-xl text-brand-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {siteConfig.client.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a href="#work" className="btn-primary">
            <Eye className="w-4 h-4" />
            View Selected Work
          </a>
          <a href="#cta" className="btn-secondary">
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Social proof row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col items-center gap-3"
        >
          <SocialLinks iconClassName="w-5 h-5" className="gap-5" />
          <p className="text-xs text-brand-text-secondary/60">
            Follow @dfrostkyng across platforms
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        className="absolute bottom-8"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-brand-text-secondary/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
