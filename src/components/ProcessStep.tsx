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
      transition={{ duration: 0.55, delay: index * 0.12 }}
      className="relative grid grid-cols-[72px_1fr] gap-6"
    >
      {/* Left: step number + connector line */}
      <div className="flex flex-col items-center">
        {/* Large decorative number */}
        <div className="relative flex items-center justify-center w-[72px] shrink-0">
          <span className="step-number select-none">{step}</span>
          {/* Small dot on top */}
          <div className="absolute w-2.5 h-2.5 rounded-full bg-brand-accent border-2 border-brand-bg top-1/2 -translate-y-1/2" />
        </div>
        {!isLast && (
          <div className="w-px flex-1 mt-2" style={{ background: "linear-gradient(to bottom, rgba(212,168,83,0.3), transparent)" }} />
        )}
      </div>

      {/* Right: content */}
      <div className={`pb-10 ${isLast ? "pb-0" : ""}`}>
        <h3 className="text-xl font-semibold text-brand-text mb-2 tracking-tight">
          {title}
        </h3>
        <p className="text-brand-text-secondary leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
