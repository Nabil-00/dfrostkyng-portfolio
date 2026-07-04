"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/content";

export default function CredibilityStrip() {
  return (
    <section className="section-padding-sm bg-brand-bg-secondary border-y border-brand-border">
      <div className="container-cinematic">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-brand-text-secondary mb-10"
        >
          A decade of moving pictures, end to end
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-brand-border rounded-2xl overflow-hidden">
          {siteConfig.client.facts.map((fact, i) => (
            <motion.div
              key={fact.value}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-brand-bg-secondary py-7 px-5 text-center hover:bg-brand-bg-elevated transition-colors duration-200"
            >
              <div className="text-2xl md:text-3xl font-bold text-brand-text tracking-tight mb-2">
                {fact.value}
              </div>
              <div className="text-xs md:text-sm text-brand-text-secondary leading-relaxed">
                {fact.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
