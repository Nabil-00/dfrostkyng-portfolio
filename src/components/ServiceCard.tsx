"use client";

import { motion } from "framer-motion";
import {
  Clapperboard,
  Film,
  Camera,
  Palette,
  Megaphone,
  Sliders,
  LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Clapperboard,
  Film,
  Camera,
  Palette,
  Megaphone,
  Sliders,
};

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
  const Icon = iconMap[icon] || Film;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-cinematic p-6 md:p-8 group"
    >
      <div className="w-12 h-12 rounded-xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center mb-5 group-hover:bg-brand-accent/15 group-hover:border-brand-accent/30 transition-all duration-300">
        <Icon className="w-6 h-6 text-brand-accent" />
      </div>
      <h3 className="text-lg font-semibold text-brand-text mb-2">{title}</h3>
      <p className="text-sm text-brand-text-secondary leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
