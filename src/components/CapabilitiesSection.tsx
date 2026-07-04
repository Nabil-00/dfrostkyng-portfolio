"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/content";

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="section-padding bg-brand-bg">
      <div className="container-cinematic">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-4">
            Also on the table
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-text tracking-tight mb-4">
            Complementary capabilities
          </h2>
          <p className="text-brand-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            The finishing craft that turns good footage into a finished piece —
            available standalone or folded into a full production.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {siteConfig.capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="card-obsidian p-6 flex flex-col gap-2"
            >
              <span
                className="w-8 h-1 rounded-full mb-2"
                style={{ background: "var(--color-brand-sage)" }}
              />
              <h3 className="text-base font-semibold text-brand-text tracking-tight">
                {cap.title}
              </h3>
              <p className="text-sm text-brand-text-secondary leading-relaxed">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
