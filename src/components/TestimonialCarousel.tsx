"use client";

import useEmblaCarousel from "embla-carousel-react";
import { siteConfig } from "@/config/content";

/**
 * Dormant testimonial carousel. Reads siteConfig.testimonials — an intentionally
 * empty typed array — and renders NOTHING until real, authorized quotes exist.
 * No logos, no avatars (we don't have photos); a mono initials block stands in.
 * Do not add sample/mock entries.
 */
export default function TestimonialCarousel() {
  const { testimonials, testimonialsSection } = siteConfig;
  const [emblaRef] = useEmblaCarousel({ loop: true, dragFree: true });

  if (testimonials.length === 0) return null;

  return (
    <section id="collaborators" className="section-padding bg-brand-bg overflow-hidden">
      <div className="container-cinematic mb-10 md:mb-12">
        <span className="inline-block font-mono text-xs tracking-[0.2em] text-brand-silver-muted mb-4">
          {testimonialsSection.eyebrow}
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-text tracking-tight">
          {testimonialsSection.heading}
        </h2>
      </div>

      {/* Full-width track — bleeds off both edges */}
      <div
        ref={emblaRef}
        className="overflow-hidden cursor-grab active:cursor-grabbing"
      >
        <div className="flex items-stretch gap-4 md:gap-6 px-6 md:px-8">
          {testimonials.map((t, i) => (
            <article
              key={`${t.brand}-${i}`}
              className="min-w-[320px] md:min-w-[400px] flex-[0_0_auto] flex flex-col justify-between gap-6 bg-brand-bg-secondary border border-brand-border rounded-[2px] p-8"
            >
              {/* Top: mono initials block + brand/name line */}
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-brand-border font-mono text-xs tracking-wide text-brand-silver">
                  {t.initials}
                </span>
                <span className="font-mono text-xs tracking-[0.15em] uppercase text-brand-silver">
                  {t.brand}
                </span>
              </div>

              {/* Middle: quote in body face */}
              <p className="text-[0.95rem] leading-relaxed text-brand-text-secondary">
                {t.quote}
              </p>

              {/* Bottom: author + role in mono */}
              <div className="font-mono text-xs leading-relaxed">
                <div className="text-brand-text">{t.author}</div>
                <div className="text-brand-silver-muted">{t.role}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
