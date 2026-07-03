"use client";

import { motion } from "framer-motion";
import { Clock, Film, Megaphone, Globe } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { siteConfig } from "@/config/content";

const credibilityCards = [
  {
    icon: Clock,
    title: "10+ Years",
    subtitle: "Collective Experience",
    description: "Across film, design, and creative direction.",
  },
  {
    icon: Film,
    title: "Full-Cycle",
    subtitle: "Video Production",
    description: "Concept through delivery, every frame intentional.",
  },
  {
    icon: Megaphone,
    title: "Commercial",
    subtitle: "Brand Campaigns",
    description: "High-impact creative that drives audience engagement.",
  },
  {
    icon: Globe,
    title: "Remote",
    subtitle: "Creative Direction",
    description: "Leading distributed teams across time zones.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <div className="container-cinematic">
        <SectionHeader
          label="About"
          title="The person behind the frame"
          centered={false}
        />

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-brand-text-secondary text-lg leading-relaxed mb-6">
              {siteConfig.client.bio.refined}
            </p>
            <p className="text-brand-text-secondary/70 leading-relaxed">
              {siteConfig.client.bio.full}
            </p>
          </motion.div>

          {/* Credibility cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {credibilityCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.subtitle}
                  className="card-cinematic p-5 text-center group"
                >
                  <Icon className="w-5 h-5 text-brand-accent mx-auto mb-3" />
                  <div className="text-sm font-semibold text-brand-text leading-tight mb-0.5">
                    {card.title}
                  </div>
                  <div className="text-sm font-medium text-brand-text-secondary leading-tight mb-1.5">
                    {card.subtitle}
                  </div>
                  <div className="text-xs text-brand-text-secondary/60 leading-relaxed">
                    {card.description}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
