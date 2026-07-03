"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/content";
import SocialLinks from "./SocialLinks";

export default function CTASection() {
  return (
    <section id="cta" className="section-padding">
      <div className="container-cinematic">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-2xl p-10 md:p-16 text-center bg-brand-bg-secondary border border-brand-border"
        >
          {/* Ambient glow */}
          <div className="absolute inset-0 bg-radial-amber" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text mb-4 tracking-tight">
              {siteConfig.cta.heading}
            </h2>
            <p className="text-brand-text-secondary text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              {siteConfig.cta.subtext}
            </p>

            {/* Primary: Instagram DM */}
            <motion.a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary text-lg px-8 py-4"
            >
              <MessageCircle className="w-5 h-5" />
              Message on Instagram
            </motion.a>

            {/* Secondary: all platforms */}
            <div className="mt-8 flex flex-col items-center gap-3">
              <p className="text-sm text-brand-text-secondary/70">
                Or connect on any platform
              </p>
              <SocialLinks iconClassName="w-6 h-6" className="gap-6" />
            </div>

            <p className="text-xs text-brand-text-secondary/50 mt-6">
              Response within 24–48 hours on Instagram
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
