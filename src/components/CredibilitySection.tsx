"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import SocialLinks from "./SocialLinks";

export default function CredibilitySection() {
  return (
    <section id="credibility" className="section-padding">
      <div className="container-cinematic">
        <SectionHeader
          label="Credibility"
          title="Trusted by brands, built for impact"
          subtitle="Over a decade of creative production. Here's where you can see the work and connect directly."
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {/* Portfolio CTA card */}
            <a
              href="#work"
              className="card-cinematic p-6 md:p-8 group text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center group-hover:bg-brand-accent/15 group-hover:border-brand-accent/30 transition-all duration-300">
                <svg className="w-7 h-7 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-brand-text mb-2 group-hover:text-brand-accent transition-colors">
                Selected Work
              </h3>
              <p className="text-sm text-brand-text-secondary leading-relaxed">
                Browse a curated selection of recent projects across film, commercial, and digital.
              </p>
              <span className="inline-block mt-4 text-xs font-medium text-brand-accent">
                View portfolio &rarr;
              </span>
            </a>

            {/* Social Connect card */}
            <div className="card-cinematic p-6 md:p-8 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center">
                <svg className="w-7 h-7 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-brand-text mb-2">
                Connect Directly
              </h3>
              <p className="text-sm text-brand-text-secondary leading-relaxed mb-4">
                Reach out on any platform. Fastest response on Instagram.
              </p>
              <SocialLinks iconClassName="w-5 h-5" className="gap-5 justify-center" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
