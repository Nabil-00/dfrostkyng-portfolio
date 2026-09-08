import type { SVGProps } from "react";

/**
 * Film-vernacular icon set — section anchors, used sparingly at 20–32px.
 * Anatomy: single-weight 1.5px stroke in currentColor, round caps/joins, 24px
 * grid, geometric + minimal. Exactly ONE flat gold accent element per icon
 * (via accentColor, default #D4A853). No fills, no white borders, no shadows.
 */

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "color"> {
  size?: number;
  accentColor?: string;
}

function Base({
  size = 24,
  children,
  ...props
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Clapperboard — the hinged top bar is the accent. */
export function ClapperIcon({ accentColor = "#D4A853", ...props }: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="10" width="18" height="10" rx="1" />
      <path d="M3 10 L4.4 5.7 L20.6 7.2 L19.2 10" stroke={accentColor} />
      <path d="M8.4 6.1 L7 9.6" />
      <path d="M13.6 6.6 L12.2 10" />
    </Base>
  );
}

/** Lens with aperture blades — one blade is the accent. */
export function LensIcon({ accentColor = "#D4A853", ...props }: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 8.8 L14.9 6.9" stroke={accentColor} />
      <path d="M15 12.4 L18 15" />
      <path d="M12.8 15 L11.4 18.4" />
      <path d="M9.4 13.4 L5.6 13" />
      <path d="M9.9 9.4 L8 5.9" />
    </Base>
  );
}

/** NLE timeline — the vertical playhead is the accent. */
export function TimelineIcon({ accentColor = "#D4A853", ...props }: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="6.5" width="18" height="4" rx="1" />
      <rect x="3" y="13.5" width="18" height="4" rx="1" />
      <path d="M9.5 6.5 L9.5 10.5" />
      <path d="M15 13.5 L15 17.5" />
      <path d="M12 4 L12 20" stroke={accentColor} />
      <circle cx="12" cy="4" r="1.1" stroke={accentColor} />
    </Base>
  );
}

/** Audio waveform — the tallest peak is the accent. */
export function WaveformIcon({ accentColor = "#D4A853", ...props }: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 10 L4 14" />
      <path d="M7.2 7.5 L7.2 16.5" />
      <path d="M10.4 4 L10.4 20" stroke={accentColor} />
      <path d="M13.6 8.5 L13.6 15.5" />
      <path d="M16.8 6 L16.8 18" />
      <path d="M20 9.5 L20 14.5" />
    </Base>
  );
}

/** Color vectorscope — the vector trace is the accent. */
export function ScopeIcon({ accentColor = "#D4A853", ...props }: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7 L12 9" />
      <path d="M12 15 L12 17" />
      <path d="M7 12 L9 12" />
      <path d="M15 12 L17 12" />
      <path d="M12 12 L16.2 8.4" stroke={accentColor} />
      <circle cx="16.2" cy="8.4" r="1.1" stroke={accentColor} />
    </Base>
  );
}

/** Stacked format plates — the front plate is the accent. */
export function DeliveryIcon({ accentColor = "#D4A853", ...props }: IconProps) {
  return (
    <Base {...props}>
      <rect x="8" y="4" width="12" height="8" rx="1" />
      <rect x="6" y="7.5" width="12" height="8" rx="1" />
      <rect x="4" y="11" width="12" height="8" rx="1" stroke={accentColor} />
    </Base>
  );
}

export const filmIcons = {
  Clapper: ClapperIcon,
  Lens: LensIcon,
  Timeline: TimelineIcon,
  Waveform: WaveformIcon,
  Scope: ScopeIcon,
  Delivery: DeliveryIcon,
} as const;

export type FilmIconName = keyof typeof filmIcons;
