"use client";

import { motion } from "framer-motion";
import { Eye, Calendar } from "lucide-react";
import { siteConfig } from "@/config/content";
import HeroMediaGrid from "./HeroMediaGrid";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section className="relative flex items-center overflow-hidden min-h-[100svh] pt-24 pb-16 md:pt-28 md:pb-20">
      {/* Z-0 — layered motion grid of media plates (edge-to-edge) */}
      <HeroMediaGrid />

      {/* Z-10 — charcoal overlay + radial vignette (no pure black) */}
      <div className="hero-overlay" />

      {/* Z-20 — static, left-aligned hero text block + CTAs */}
      <div className="container-cinematic relative z-20">
        <div className="max-w-4xl text-left">
          {/* Credibility badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex mb-6"
          >
            <span className="badge-credibility">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
              Cinematic Direction • Editing • Brand Films
            </span>
          </motion.div>

          {/* Headline — flat gold accent, no gradient text */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl text-[2.75rem] leading-[1.0] sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[5.5rem] font-extrabold tracking-[-0.03em] text-brand-text mb-6"
          >
            Scroll-stopping Videos For{" "}
            <span className="text-brand-accent">Bold Brands</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-base md:text-lg text-brand-text-secondary max-w-2xl mb-8 leading-relaxed"
          >
            {siteConfig.client.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-8"
          >
            <a href="#start-here" className="btn-primary w-full sm:w-auto justify-center">
              <Calendar className="w-4 h-4" />
              Book a Discovery Call
            </a>
            <a
              href="#work"
              className="btn-secondary w-full sm:w-auto justify-center"
            >
              <Eye className="w-4 h-4" />
              View Projects
            </a>
          </motion.div>

          {/* Social row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col items-start gap-3"
          >
            <SocialLinks iconClassName="w-5 h-5" className="gap-5" />
            <p className="text-xs text-brand-text-secondary tracking-wider uppercase">
              Follow @dfrostkyng
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
