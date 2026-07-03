"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import SectionHeader from "./SectionHeader";

export default function ShowcaseSection() {
  return (
    <section id="showcase" className="section-padding bg-brand-bg-secondary/50">
      <div className="container-cinematic">
        <SectionHeader
          label="Featured Reel"
          title="See the work in motion"
          subtitle="A curated selection of recent projects — from brand films to commercial campaigns."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative aspect-video max-w-4xl mx-auto rounded-xl overflow-hidden card-cinematic glow-amber group cursor-pointer"
        >
          {/* Placeholder gradient for showreel */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-bg via-brand-bg-secondary to-brand-bg flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center group-hover:bg-brand-accent/20 group-hover:border-brand-accent/40 transition-all duration-500">
                <Play className="w-10 h-10 text-brand-accent ml-1" />
              </div>
              <p className="text-brand-text-secondary text-sm">
                Showreel placeholder — replace with embedded video
              </p>
            </div>
          </div>

          {/* Subtle animated border glow on hover */}
          <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute inset-0 rounded-xl" style={{
              boxShadow: "inset 0 0 60px rgba(217, 119, 6, 0.1)",
            }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
