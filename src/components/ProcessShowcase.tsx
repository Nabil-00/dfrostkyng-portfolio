"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/content";
import { cn } from "@/lib/cn";
import { gradeStyle } from "./MediaPlate";
import ProcessStep from "./ProcessStep";
import SectionHeader from "./SectionHeader";

const steps = siteConfig.process;

/**
 * Sticky scroll-linked showcase (augments the Process section).
 * Desktop: left sticky flat 2.39:1 "monitor" whose plate crossfades (opacity
 * only, 250ms) as the right-column narrative blocks enter view — active index
 * driven by IntersectionObserver. Mobile: collapses to the existing vertical
 * ProcessStep timeline (no sticky).
 */
export default function ProcessShowcase() {
  const [active, setActive] = useState(0);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    // Active = the last block whose top has scrolled past the vertical mid-line.
    // (A centered "band" never activates the final block — it can't reach center
    // before the section ends — which left the monitor caption one step behind.)
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.5;
      let idx = 0;
      for (let i = 0; i < blockRefs.current.length; i++) {
        const el = blockRefs.current[i];
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      }
      setActive(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="process" className="section-padding bg-brand-bg">
      <div className="container-cinematic">
        {/* Mobile heading (desktop heading is pinned inside the sticky column) */}
        <div className="md:hidden">
          <SectionHeader
            label="Process"
            title="How we go from idea to impact"
            subtitle="A proven framework refined over a decade of creative production."
            centered={false}
          />
        </div>

        {/* ── Desktop: sticky (heading + monitor) + scroll-linked narrative ── */}
        <div className="hidden md:grid md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Left: heading + monitor stay pinned together while narrative scrolls */}
          <div className="md:sticky md:top-24 self-start">
            <SectionHeader
              label="Process"
              title="How we go from idea to impact"
              subtitle="A proven framework refined over a decade of creative production."
              centered={false}
            />
            <div className="plate">
              <div className="plate__frame">
                {steps.map((step, i) => (
                  <div key={step.step} className="monitor__layer" data-active={i === active}>
                    <div className="plate__grade" style={gradeStyle(i * 2 + 1)} />
                    <div className="plate__scan" />
                  </div>
                ))}
              </div>
              <div className="plate__cap">
                <span className="truncate">
                  {steps[active].step} · {steps[active].title}
                </span>
                <span className="plate__cap-accent shrink-0">2.39:1</span>
              </div>
            </div>
          </div>

          {/* Right: narrative blocks, gap-[40vh] */}
          <div className="flex flex-col gap-[40vh] py-[20vh]">
            {steps.map((step, i) => (
              <div
                key={step.step}
                data-index={i}
                ref={(el) => {
                  blockRefs.current[i] = el;
                }}
                className={cn(
                  "transition-opacity duration-300",
                  i === active ? "opacity-100" : "opacity-40"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-xs tracking-[0.25em]",
                    i === active ? "text-brand-accent" : "text-brand-silver"
                  )}
                >
                  {step.step}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-brand-text mt-3 mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-brand-text-secondary leading-relaxed max-w-md">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Mobile: existing vertical timeline, no sticky ── */}
        <div className="md:hidden">
          {steps.map((step, i) => (
            <ProcessStep
              key={step.step}
              step={step.step}
              title={step.title}
              description={step.description}
              index={i}
              isLast={i === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
