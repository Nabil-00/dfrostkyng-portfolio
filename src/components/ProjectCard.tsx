"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  index: number;
}

const placeholderGradients = [
  "from-amber-900/30 via-brand-bg to-brand-bg-secondary",
  "from-green-900/30 via-brand-bg to-brand-bg-secondary",
  "from-amber-800/20 via-brand-bg-secondary to-brand-bg",
  "from-brand-green/10 via-brand-bg to-amber-900/20",
  "from-brand-bg-secondary via-amber-900/20 to-brand-bg",
  "from-brand-bg via-green-900/20 to-amber-900/20",
];

export default function ProjectCard({
  title,
  category,
  description,
  index,
}: ProjectCardProps) {
  const gradient = placeholderGradients[index % placeholderGradients.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-cinematic overflow-hidden group cursor-pointer"
    >
      {/* Placeholder thumbnail */}
      <div
        className={`aspect-[16/10] bg-gradient-to-br ${gradient} flex items-center justify-center`}
      >
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-brand-text/5 border border-brand-text/10 flex items-center justify-center">
            <ArrowUpRight className="w-6 h-6 text-brand-text/20 group-hover:text-brand-accent transition-colors duration-300" />
          </div>
          <p className="text-xs text-brand-text/30">Project thumbnail</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 md:p-6">
        <span className="text-xs font-medium text-brand-accent uppercase tracking-wider">
          {category}
        </span>
        <h3 className="text-lg font-semibold text-brand-text mt-1 mb-2 group-hover:text-brand-accent transition-colors">
          {title}
        </h3>
        <p className="text-sm text-brand-text-secondary leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
