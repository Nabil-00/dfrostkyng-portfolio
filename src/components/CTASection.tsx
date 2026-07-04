"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/content";
import SocialLinks from "./SocialLinks";

export default function CTASection() {
  return (
    <section id="cta" className="section-padding bg-brand-bg-secondary">
      <div className="container-cinematic">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl p-10 md:p-16 lg:p-20"
          style={{
            background: "linear-gradient(135deg, #191919 0%, #141414 100%)",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.08), 0 32px 80px rgba(0,0,0,0.4)",
          }}
        >
          {/* Ambient glow */}
          <div className="absolute inset-0 bg-radial-gold opacity-60" />
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(212,168,83,0.07) 0%, transparent 70%)" }}
          />

          <div className="relative z-10 text-center">
            {/* Label */}
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-6">
              Let&apos;s work together
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text mb-5 tracking-tight leading-tight">
              {siteConfig.cta.heading}
            </h2>
            <p className="text-brand-text-secondary text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              {siteConfig.cta.subtext}
            </p>

            {/* Primary CTA */}
            <motion.a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary text-base px-8 py-4 inline-flex"
            >
              <MessageCircle className="w-5 h-5" />
              {siteConfig.cta.buttonText}
              <ArrowUpRight className="w-4 h-4 ml-0.5" />
            </motion.a>

            {/* Divider */}
            <div className="mt-10 flex items-center gap-4 justify-center">
              <div className="h-px w-16 bg-brand-border" />
              <span className="text-xs text-brand-text-secondary uppercase tracking-widest">or connect on</span>
              <div className="h-px w-16 bg-brand-border" />
            </div>

            <div className="mt-6 flex flex-col items-center gap-4">
              <SocialLinks iconClassName="w-5 h-5" className="gap-6" />
              {/* NEEDS CLIENT CONFIRMATION: only keep this response-time claim if
                  David can actually meet it. Remove if unconfirmed. */}
              <p className="text-xs text-brand-text-secondary tracking-wider">
                Response within 24–48 hours on Instagram
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
