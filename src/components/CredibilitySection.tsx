"use client";

import { motion } from "framer-motion";
import SocialLinks from "./SocialLinks";
import { ArrowRight } from "lucide-react";

export default function CredibilitySection() {
  return (
    <section id="credibility" className="section-padding bg-brand-bg">
      <div className="container-cinematic">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-4">
            Credibility
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-text tracking-tight mb-4">
            Let the work and the conversation speak
          </h2>
          <p className="text-brand-text-secondary text-lg max-w-xl mx-auto leading-relaxed">
            No borrowed logos or invented quotes — see the work directly and reach
            out on the platform you already use.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
            {/* Portfolio CTA card */}
            <a
              href="#work"
              className="card-obsidian p-7 group text-center flex flex-col items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-accent-dim border border-brand-accent/20 flex items-center justify-center group-hover:border-brand-accent/35 transition-all duration-300">
                <svg className="w-5 h-5 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-brand-text mb-1.5 group-hover:text-brand-accent transition-colors">
                  Selected Work
                </h3>
                <p className="text-sm text-brand-text-secondary leading-relaxed">
                  Browse recent projects across film, commercial, and digital.
                </p>
              </div>
              <span className="btn-ghost mt-auto">
                View portfolio <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Social Connect card */}
            <div className="card-obsidian p-7 text-center flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-accent-dim border border-brand-accent/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-brand-text mb-1.5">
                  Connect Directly
                </h3>
                <p className="text-sm text-brand-text-secondary leading-relaxed">
                  Reach out on any platform. Fastest response on Instagram.
                </p>
              </div>
              <SocialLinks iconClassName="w-5 h-5" className="gap-5 justify-center mt-auto" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
