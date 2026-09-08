"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { filmIcons, ClapperIcon, type FilmIconName } from "./icons/FilmIcons";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  index: number;
}

export default function ServiceCard({
  title,
  description,
  icon,
  index,
}: ServiceCardProps) {
  const Icon = filmIcons[icon as FilmIconName] ?? ClapperIcon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="card-obsidian p-7 group flex flex-col gap-5 cursor-pointer"
    >
      {/* Mono-index line with film-vernacular anchor icon */}
      <div className="flex items-center gap-3">
        <Icon size={24} className="text-brand-silver shrink-0" />
        <span className="font-mono text-xs tracking-[0.2em] text-brand-silver-muted">
          S/{String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Text */}
      <div className="flex-1">
        <h3 className="text-base font-semibold text-brand-text mb-2 group-hover:text-brand-accent transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm text-brand-text-secondary leading-relaxed">
          {description}
        </p>
      </div>

      {/* Micro CTA */}
      <div className="mt-auto pt-3 border-t border-brand-border flex items-center justify-between">
        <span className="text-xs font-medium text-brand-text-secondary tracking-wide group-hover:text-brand-accent transition-colors duration-300">
          Explore service
        </span>
        <ArrowUpRight className="w-4 h-4 text-brand-text-secondary/30 group-hover:text-brand-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300" />
      </div>
    </motion.div>
  );
}
