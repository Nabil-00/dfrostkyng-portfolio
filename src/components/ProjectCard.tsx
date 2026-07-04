"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  role: string;
  description: string;
  index: number;
}

// Rich gradient palettes for cinematic placeholder thumbnails
const placeholderStyles = [
  { gradient: "from-[#2A1A0A] via-[#1A1208] to-[#0C0C0C]", accent: "from-[#D4A853]/30 to-transparent" },
  { gradient: "from-[#0A0A1A] via-[#0E0E1A] to-[#0C0C0C]", accent: "from-[#6060D4]/20 to-transparent" },
  { gradient: "from-[#0A1A0A] via-[#0E160E] to-[#0C0C0C]", accent: "from-[#50A850]/20 to-transparent" },
  { gradient: "from-[#1A0A0A] via-[#1A0E0E] to-[#0C0C0C]", accent: "from-[#D45050]/20 to-transparent" },
  { gradient: "from-[#1A150A] via-[#141008] to-[#0C0C0C]", accent: "from-[#D4A853]/20 to-transparent" },
  { gradient: "from-[#0A0E1A] via-[#08101A] to-[#0C0C0C]", accent: "from-[#5080D4]/20 to-transparent" },
];

export default function ProjectCard({
  title,
  category,
  role,
  description,
  index,
}: ProjectCardProps) {
  const style = placeholderStyles[index % placeholderStyles.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group cursor-pointer rounded-2xl overflow-hidden"
      style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.07)" }}
    >
      {/* Thumbnail */}
      <div
        className={`relative aspect-[16/10] bg-gradient-to-br ${style.gradient} overflow-hidden`}
      >
        {/* Cinematic light leak */}
        <div className={`absolute inset-0 bg-gradient-to-t ${style.accent}`} />

        {/* Scanline texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)",
          }}
        />

        {/* Hover reveal overlay */}
        <div className="absolute inset-0 bg-brand-accent/0 group-hover:bg-brand-accent/5 transition-all duration-500 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-brand-bg/60 backdrop-blur-sm border border-brand-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400 scale-90 group-hover:scale-100">
            <ArrowUpRight className="w-5 h-5 text-brand-accent" />
          </div>
        </div>

        {/* Category pill — top left */}
        <div className="absolute top-4 left-4">
          <span className="text-[0.7rem] font-semibold uppercase tracking-widest text-brand-accent bg-brand-bg/60 backdrop-blur-sm border border-brand-border px-3 py-1.5 rounded-full">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="bg-brand-bg-card border-t border-brand-border p-5 md:p-6">
        <h3 className="text-base font-semibold text-brand-text mb-1 group-hover:text-brand-accent transition-colors duration-300 tracking-tight">
          {title}
        </h3>
        <p className="text-xs font-medium text-brand-accent/70 mb-2.5 tracking-wide">
          Role: {role}
        </p>
        <p className="text-sm text-brand-text-secondary leading-relaxed mb-4">
          {description}
        </p>
        <span className="btn-ghost">
          View project
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </motion.div>
  );
}
