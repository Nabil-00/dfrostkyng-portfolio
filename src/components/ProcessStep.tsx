"use client";

import { motion } from "framer-motion";

interface ProcessStepProps {
  step: string;
  title: string;
  description: string;
  index: number;
  isLast: boolean;
}

export default function ProcessStep({
  step,
  title,
  description,
  index,
  isLast,
}: ProcessStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative flex gap-6"
    >
      {/* Step number + connector */}
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent font-bold text-sm shrink-0">
          {step}
        </div>
        {!isLast && (
          <div className="w-px flex-1 bg-brand-border my-2" />
        )}
      </div>

      {/* Content */}
      <div className="pb-10">
        <h3 className="text-xl font-semibold text-brand-text mb-2">{title}</h3>
        <p className="text-brand-text-secondary leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
