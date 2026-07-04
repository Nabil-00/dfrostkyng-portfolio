"use client";

import { motion } from "framer-motion";
import { Eye, MessageCircle, Play } from "lucide-react";
import { siteConfig } from "@/config/content";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center overflow-hidden pt-32 pb-20 md:pt-40">
      {/* Background layers */}
      <div className="absolute inset-0 bg-radial-gold" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "100px 100px",
        }}
      />

      <div className="container-cinematic relative z-10 text-center">
        {/* Credibility badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-8"
        >
          <span className="badge-credibility">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
            Cinematic Direction • Editing • Brand Films
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-[2.5rem] leading-[1.05] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-brand-text mb-6"
        >
          Visual stories built for brands, creators, and audiences that{" "}
          <span className="text-gradient-gold">don&apos;t scroll past ordinary.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-base md:text-lg text-brand-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {siteConfig.client.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10"
        >
          <a href="#work" className="btn-primary w-full sm:w-auto justify-center">
            <Eye className="w-4 h-4" />
            View Selected Work
          </a>
          <a
            href={siteConfig.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary w-full sm:w-auto justify-center"
          >
            <MessageCircle className="w-4 h-4" />
            Message on Instagram
          </a>
        </motion.div>

        {/* Social row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col items-center gap-3 mb-16"
        >
          <SocialLinks iconClassName="w-5 h-5" className="gap-5 justify-center" />
          <p className="text-xs text-brand-text-secondary tracking-wider uppercase">
            Follow @dfrostkyng
          </p>
        </motion.div>
      </div>

      {/* Showreel / media placeholder — the site's single showreel slot */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="container-cinematic relative z-10"
      >
        <div
          className="relative aspect-video max-w-5xl mx-auto rounded-2xl overflow-hidden group cursor-pointer"
          style={{
            boxShadow:
              "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.07)",
          }}
        >
          {/* Gradient placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-[#141414] to-[#0C0C0C]" />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
            }}
          />

          {/* Play affordance */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center backdrop-blur-sm group-hover:bg-brand-accent/25 group-hover:border-brand-accent/50 transition-all duration-300">
              <Play className="w-8 h-8 md:w-9 md:h-9 text-brand-accent ml-1" />
            </div>
            <p className="text-brand-text-secondary text-xs md:text-sm tracking-wide">
              Showreel placeholder — replace with Vimeo / YouTube embed
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
