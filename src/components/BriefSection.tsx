"use client";

import { motion } from "framer-motion";
import { Check, Calendar, Mail, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/content";

export default function BriefSection() {
  const briefMailto = `mailto:contact@dfrostkyng.com?subject=Project%20Brief%20%E2%80%94%20David%20Damasus&body=Hi%20David,%0A%0AHere%20is%20a%20brief%20for%20a%20new%20video%20project:%0A%0A1.%20What%20we're%20making%20and%20who%20it's%20for:%0A%0A2.%20The%20goal%20or%20reaction%20we%20want:%0A%0A3.%20Rough%20timeline%20and%20any%20hard%20deadlines:%0A%0A4.%20Deliverables%20and%20formats%20needed:%0A%0A5.%20Ballpark%20budget%20range:%0A%0A`;

  return (
    <section id="start-here" className="section-padding bg-brand-bg-secondary scroll-mt-16">
      {/* Anchor for backwards compatibility */}
      <div id="brief" className="sr-only" />
      <div className="container-cinematic">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: copy + dual CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-4">
              Start Here
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-text tracking-tight mb-5 leading-tight">
              Ready to take your videos from boring to &ldquo;crazy good&rdquo;?
            </h2>
            <p className="text-brand-text-secondary text-lg leading-relaxed mb-8 max-w-lg">
              Book a 20-minute discovery call, or send an email and get a scope back, from a single edit to a full-cycle brand film.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Book a Discovery Call
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={briefMailto}
                className="btn-secondary justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Send a Brief
              </a>
            </div>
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
