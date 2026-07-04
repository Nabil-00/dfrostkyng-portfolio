"use client";

import { motion } from "framer-motion";
import { Clapperboard, Palette, Zap, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: Clapperboard,
    headline: "Cinematic storytelling",
    body:
      "Every frame is intentional. We bring narrative structure, lighting design, and editorial precision to transform your ideas into visuals that hold attention from first frame to last.",
    cta: "View film work",
    href: "#work",
  },
  {
    icon: Palette,
    headline: "Your brand, elevated",
    body:
      "We align visual identity with your brand goals — cohesive, intentional, and distinctive. No generic output. Every project looks and feels unmistakably yours.",
    cta: "Explore services",
    href: "#services",
  },
  {
    icon: Zap,
    headline: "Full-cycle delivery",
    body:
      "From concept to final export — direction, cinematography, editing, color grading, and sound design. One creative partner for the entire pipeline.",
    cta: "See the process",
    href: "#process",
  },
  {
    icon: ShieldCheck,
    headline: "Commercial-grade results",
    body:
      "A proven track record of leading distributed teams and delivering high-impact campaigns for brands, creators, and organizations across industries.",
    cta: "Start a project",
    href: "#cta",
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
            What sets this work apart
          </h2>
          <p className="text-brand-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            Not just a camera operator — a strategic creative partner who understands story, brand, and the audience you need to move.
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
                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-brand-accent-dim border border-brand-accent/20 flex items-center justify-center group-hover:border-brand-accent/35 transition-all duration-300">
                  <Icon className="w-5 h-5 text-brand-accent" />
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
