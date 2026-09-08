import { siteConfig } from "@/config/content";
import MediaPlate from "./MediaPlate";

/**
 * Z-0 of the hero: an edge-to-edge grid of vertical columns of duotone media
 * plates. Columns loop with pure-CSS translateY keyframes (content duplicated
 * once → translateY(-50%) is seamless), alternating direction across 3 speeds.
 * No JS animation loop.
 *
 * Mobile (<768px) and prefers-reduced-motion swap to a static 2-row snapshot
 * (see .hero-grid / .hero-grid-static rules in globals.css).
 */

const CAPTIONS = siteConfig.plateCaptions;
const METAS = ["REC", "A-CAM", "24 FPS", "LOG", "B-CAM", "48 FPS"];

const COLS = ["hero-col--a", "hero-col--b", "hero-col--c", "hero-col--d", "hero-col--e"];
const PER_COL = 7;

interface Plate {
  variant: number;
  caption: string;
  meta: string;
}

// Deterministic spread so columns never align and no plate repeats within view.
function plateAt(seed: number): Plate {
  return {
    variant: (seed * 3 + 1) % 10,
    caption: CAPTIONS[seed % CAPTIONS.length],
    meta: METAS[seed % METAS.length],
  };
}

function Column({ colClass, seedBase }: { colClass: string; seedBase: number }) {
  const plates = Array.from({ length: PER_COL }, (_, row) => plateAt(seedBase + row * 3));
  return (
    <div className="hero-col">
      <div className={`hero-col__track ${colClass}`}>
        {/* set + duplicate → seamless -50% loop */}
        {[0, 1].map((dup) =>
          plates.map((p, i) => (
            <MediaPlate
              key={`${dup}-${i}`}
              variant={p.variant}
              caption={p.caption}
              meta={p.meta}
              className={dup === 1 ? "" : undefined}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default function HeroMediaGrid() {
  return (
    <>
      {/* Animated columns — desktop, motion allowed */}
      <div className="hero-grid" aria-hidden="true">
        {COLS.map((colClass, col) => (
          <Column key={colClass} colClass={colClass} seedBase={col * 7} />
        ))}
      </div>

      {/* Static 2-row snapshot — mobile / prefers-reduced-motion */}
      <div className="hero-grid-static" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => {
          const p = plateAt(i * 5 + 2);
          return <MediaPlate key={i} variant={p.variant} caption={p.caption} meta={p.meta} fill />;
        })}
      </div>
    </>
  );
}
