import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/content";

/**
 * Marquee ticker directly under the hero. Full-width band on --bg-1 with
 * hairlines top/bottom. Infinite translateX loop (content duplicated for a
 * gapless -50% loop), ~45s, pauses on hover. Under prefers-reduced-motion it
 * falls back to a static centered line (see .ticker rules in globals.css).
 *
 * Disciplines render in the display face; separators are mono, flat gold.
 */

const WORDS = siteConfig.disciplines.map((d) => d.toUpperCase());

function Group({ dup = false }: { dup?: boolean }) {
  return (
    <div className={cn("ticker__group", dup && "ticker__group--dup")} aria-hidden={dup || undefined}>
      {WORDS.map((word, i) => (
        <Fragment key={i}>
          <span className="ticker__word text-sm md:text-lg">{word}</span>
          <span className="ticker__sep text-sm md:text-lg" aria-hidden="true">
            ·
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export default function TextTicker() {
  return (
    <section aria-label="Disciplines" className="ticker-band">
      <div className="ticker py-4 md:py-5">
        <div className="ticker__track">
          <Group />
          <Group dup />
        </div>
      </div>
    </section>
  );
}
