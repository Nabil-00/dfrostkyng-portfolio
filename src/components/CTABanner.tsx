"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/content";

export default function CTABanner() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden bg-brand-accent"
    >
      {/* Subtle texture on the gold band */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(12,12,12,0.4) 12px, rgba(12,12,12,0.4) 13px)",
        }}
      />

      <div className="container-cinematic relative z-10 py-14 md:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#0C0C0C] leading-[1.1]">
              Your brand has a story. Let&apos;s put it on screen.
            </h2>
            <p className="mt-4 text-[#0C0C0C]/70 text-base md:text-lg leading-relaxed">
              Send a short brief and get an honest scope back — from a single edit to
              a full-cycle brand film.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0C0C0C] text-brand-accent font-semibold text-sm rounded-full hover:bg-[#1A1A1A] transition-colors duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              Message on Instagram
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-transparent text-[#0C0C0C] font-semibold text-sm rounded-full border border-[#0C0C0C]/25 hover:border-[#0C0C0C]/60 hover:bg-[#0C0C0C]/5 transition-colors duration-200"
            >
              View Selected Work
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
