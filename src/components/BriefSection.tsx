"use client";

import { motion } from "framer-motion";
import { Check, MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/content";

export default function BriefSection() {
  return (
    <section id="brief" className="section-padding bg-brand-bg-secondary">
      <div className="container-cinematic">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: copy + CTA */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-4">
              Start here
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-text tracking-tight mb-5 leading-tight">
              {siteConfig.brief.heading}
            </h2>
            <p className="text-brand-text-secondary text-lg leading-relaxed mb-8 max-w-lg">
              {siteConfig.brief.subtext}
            </p>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="w-4 h-4" />
              Send a brief on Instagram
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Right: checklist card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="card-obsidian p-8 md:p-10"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-text-secondary mb-6">
              What to include
            </h3>
            <ul className="flex flex-col gap-4">
              {siteConfig.brief.checklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-brand-accent-dim border border-brand-accent/25 flex items-center justify-center">
                    <Check className="w-3 h-3 text-brand-accent" />
                  </span>
                  <span className="text-brand-text leading-relaxed text-[0.9375rem]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
