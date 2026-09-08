import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/content";

/**
 * Dormant trust ticker. Shares the marquee mechanic with <TextTicker> but is
 * fed from siteConfig.trustLogos — an intentionally empty typed array. Renders
 * NOTHING until real, authorized marks are supplied. Do not populate with
 * placeholder logos, review counts, or brand names.
 */

function Group({ dup = false }: { dup?: boolean }) {
  return (
    <div className={cn("ticker__group", dup && "ticker__group--dup")} aria-hidden={dup || undefined}>
      {siteConfig.trustLogos.map((logo, i) => (
        <span key={i} className="px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.src} alt={logo.name} className="h-6 w-auto opacity-70" />
        </span>
      ))}
    </div>
  );
}

export default function LogoTicker() {
  if (siteConfig.trustLogos.length === 0) return null;

  return (
    <section aria-label="Trusted by" className="ticker-band">
      <div className="ticker py-5 md:py-6">
        <div className="ticker__track">
          <Group />
          <Group dup />
        </div>
      </div>
    </section>
  );
}
