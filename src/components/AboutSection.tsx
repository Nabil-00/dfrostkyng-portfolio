"use client";

import { motion } from "framer-motion";
import { User, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/content";

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-brand-bg">
      <div className="container-cinematic">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-4">
            About
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-text tracking-tight">
            The person behind the frame
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5"
          >
            {siteConfig.client.bio.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "text-brand-text text-lg leading-relaxed font-medium"
                    : "text-brand-text-secondary leading-relaxed text-[0.9375rem]"
                }
              >
                {p}
              </p>
            ))}

            {/* Below about CTA */}
            <div className="mt-4 pt-6 border-t border-brand-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <span className="text-sm text-brand-text-secondary">
                Some projects need more than one person.
              </span>
              <a
                href="/team"
                className="btn-secondary !py-2 !px-4 !text-xs gap-1.5 inline-flex items-center group"
              >
                Meet My Team
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Portrait placeholder + disciplines */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-5"
          >
            {/* Portrait placeholder — swap for a real photo of David */}
            <div
              className="relative aspect-[4/5] rounded-2xl overflow-hidden"
              style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.07)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-[#141414] to-[#0C0C0C]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
                <div className="w-14 h-14 rounded-full bg-brand-accent/10 border border-brand-accent/25 flex items-center justify-center">
                  <User className="w-6 h-6 text-brand-accent" />
                </div>
                <p className="text-xs text-brand-text-secondary tracking-wide">
                  Portrait placeholder — add a photo of David
                </p>
              </div>
            </div>

            {/* Discipline tags */}
            <div className="flex flex-wrap gap-2">
              {siteConfig.client.roles.map((role) => (
                <span
                  key={role}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium text-brand-text-secondary border border-brand-border bg-brand-bg-card"
                >
                  {role}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
