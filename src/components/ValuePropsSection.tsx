"use client";

import { motion } from "framer-motion";
import { ClapperIcon, LensIcon, DeliveryIcon, ScopeIcon } from "./icons/FilmIcons";

const pillars = [
  {
    icon: ClapperIcon,
    headline: "Cinematic storytelling",
    body:
      "Every frame is intentional. Narrative structure, lighting design, and editorial precision turn an idea into visuals that hold attention from first frame to last.",
    cta: "View film work",
    href: "#work",
  },
  {
    icon: LensIcon,
    headline: "Personalised branding",
    body:
      "Visual identity and brand goals stay aligned throughout. The output is distinctive, not generic, and unmistakably yours.",
    cta: "Explore services",
    href: "#services",
  },
  {
    icon: DeliveryIcon,
    headline: "Full-cycle delivery",
    body:
      "Concept, cinematography, editing, color, sound. One person managing the whole pipeline, so nothing gets lost in handoffs.",
    cta: "See the process",
    href: "#process",
  },
  {
    icon: ScopeIcon,
    headline: "Commercial-grade results",
    body:
      "A track record of leading distributed teams and delivering brand campaigns for creators and organizations across industries.",
    cta: "Book a call",
    href: "#start-here",
  },
];

export default function ValuePropsSection() {
  return (
    <section id="why" className="section-padding bg-brand-bg-secondary">
      <div className="container-cinematic">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-4">
            Why David
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-text tracking-tight mb-4">
            Why Bold Brands Choose Us
          </h2>
          <p className="text-brand-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            You’ll be working with a creative team who study your story, brand, and the audience, and deliver results.
          </p>
        </motion.div>

        {/* 2×2 grid — mprez "value props" style */}
        <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.headline}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card-obsidian p-8 md:p-10 group flex flex-col gap-6"
              >
                {/* Mono-index line with film-vernacular anchor icon */}
                <div className="flex items-center gap-3">
                  <Icon size={24} className="text-brand-silver shrink-0" />
                  <span className="font-mono text-xs tracking-[0.2em] text-brand-silver-muted">
                    W/{String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Copy */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-brand-text mb-3 tracking-tight">
                    {pillar.headline}
                  </h3>
                  <p className="text-brand-text-secondary leading-relaxed text-[0.9375rem]">
                    {pillar.body}
                  </p>
                </div>

                {/* Ghost CTA */}
                <a href={pillar.href} className="btn-ghost group-hover:gap-2.5">
                  {pillar.cta}
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
