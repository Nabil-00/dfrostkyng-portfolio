import { cn } from "@/lib/cn";

/**
 * Graded duotone plate variants — palette tokens ONLY (no new colors).
 * Each is a soft directional "key light" (accent tone, contained background
 * gradient — not a glow) over a charcoal duotone. Enough variants that columns
 * never visibly repeat. Used by the hero motion grid and the showcase monitor.
 */
const GRADES = [
  { key: "rgba(212,168,83,0.28)", pos: "28% 18%", a: "#141414", b: "#0C0C0C" }, // gold
  { key: "rgba(143,169,155,0.26)", pos: "72% 22%", a: "#191919", b: "#0C0C0C" }, // sage
  { key: "rgba(154,154,154,0.20)", pos: "40% 30%", a: "#1F1F1F", b: "#0C0C0C" }, // silver
  { key: "rgba(160,120,48,0.32)", pos: "20% 24%", a: "#141414", b: "#0C0C0C" }, // gold-muted
  { key: "rgba(240,200,117,0.22)", pos: "62% 16%", a: "#191919", b: "#0C0C0C" }, // accent-light
  { key: "rgba(143,169,155,0.18)", pos: "34% 26%", a: "#1F1F1F", b: "#0C0C0C" }, // sage dim
  { key: "rgba(212,168,83,0.20)", pos: "76% 28%", a: "#191919", b: "#0C0C0C" }, // gold low
  { key: "rgba(102,102,102,0.22)", pos: "24% 20%", a: "#1F1F1F", b: "#0C0C0C" }, // silver-muted
  { key: "rgba(240,200,117,0.18)", pos: "50% 20%", a: "#141414", b: "#0C0C0C" }, // accent-light low
  { key: "rgba(160,120,48,0.24)", pos: "70% 30%", a: "#191919", b: "#0C0C0C" }, // gold-muted low
];

export function gradeStyle(variant: number): React.CSSProperties {
  const g = GRADES[((variant % GRADES.length) + GRADES.length) % GRADES.length];
  return {
    background: `radial-gradient(120% 130% at ${g.pos}, ${g.key} 0%, transparent 58%), linear-gradient(140deg, ${g.a} 0%, ${g.b} 100%)`,
  };
}

interface MediaPlateProps {
  variant: number;
  caption: string;
  /** Small mono accent on the right of the caption row (e.g. "REC", step index). */
  meta?: string;
  className?: string;
  /** Fill the parent's height instead of enforcing 2.39:1 (static grid / monitor). */
  fill?: boolean;
}

export default function MediaPlate({
  variant,
  caption,
  meta = "REC",
  className,
  fill = false,
}: MediaPlateProps) {
  return (
    <div className={cn("plate", className)}>
      <div
        className="plate__frame"
        style={fill ? { aspectRatio: "auto", height: "100%" } : undefined}
      >
        <div className="plate__grade" style={gradeStyle(variant)} />
        <div className="plate__scan" />
      </div>
      <div className="plate__cap">
        <span className="truncate">{caption}</span>
        <span className="plate__cap-accent shrink-0">{meta}</span>
      </div>
    </div>
  );
}
