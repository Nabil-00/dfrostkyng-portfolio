"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  index: number;
}

export default function TestimonialCard({
  quote,
  name,
  role,
  index,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="card-cinematic p-6 md:p-8 flex flex-col"
    >
      <Quote className="w-8 h-8 text-brand-accent/30 mb-4" />
      <blockquote className="text-brand-text leading-relaxed mb-6 flex-1">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div>
        <p className="font-semibold text-brand-text text-sm">{name}</p>
        <p className="text-xs text-brand-text-secondary mt-0.5">{role}</p>
      </div>
    </motion.div>
  );
}
