import React from "react";
import { SITE_NAME } from "@/lib/site";
import {
  LOGO_TAGLINE,
  type LogoTone,
} from "./logo/geometry";

export type { LogoTone };

export interface LibreCorsaLogoProps {
  /**
   * - "full": emblem + LIBRECORSA wordmark + bars and tagline
   * - "compact": emblem + wordmark (headers, the HUD)
   * - "mark": the emblem alone (favicon, wheel badge)
   */
  variant?: "full" | "compact" | "mark";
  /** Overall size of the lock-up (the mark alone is sized by className) */
  size?: "sm" | "md" | "lg";
  className?: string;
  subtitle?: string;
  /** "on-dark" (default), "on-light" (LIBRE in void) or "mono" (everything in the current text colour) */
  tone?: LogoTone;
}

export interface LibreCorsaMarkProps {
  className?: string;
  /** Accessible name; an empty string makes the emblem decorative */
  title?: string;
  tone?: LogoTone;
  /**
   * "auto" (default) draws the small emblem (no kerb, no streaks, heavier L and C) when the mark is under 32 px wide
   * and the full one from 32 px up; "full" and "small" force one.
   */
  detail?: "auto" | "full" | "small";
}

const SIZES = {
  sm: { mark: "h-8 w-8", word: "text-lg", gap: "gap-2.5" },
  md: { mark: "h-11 w-11", word: "text-2xl", gap: "gap-3" },
  // lg shrinks on a phone (width) and a landscape phone (height) so the lock-up never runs off the screen
  lg: {
    mark: "h-[clamp(2.75rem,min(13vw,12vh),4rem)] w-[clamp(2.75rem,min(13vw,12vh),4rem)]",
    word: "text-[clamp(1.5rem,min(8.4vw,7vh),2.6rem)]",
    gap: "gap-[clamp(0.75rem,3.5vw,1rem)]",
  },
} as const;

const TONES: Record<LogoTone, { primary: string; accent: string; word: string; bars: readonly string[]; tagline: string }> = {
  "on-dark": {
    primary: "text-lc-chalk",
    accent: "text-lc-volt",
    // keeps the wordmark legible where the lock-up sits over the scene
    word: "drop-shadow-[0_2px_18px_color-mix(in_srgb,var(--color-lc-void)_60%,transparent)]",
    bars: ["bg-lc-volt", "bg-lc-cyan", "bg-lc-crimson"],
    tagline: "text-lc-slate",
  },
  "on-light": {
    primary: "text-lc-void",
    accent: "text-lc-volt",
    word: "",
    bars: ["bg-lc-volt", "bg-lc-cyan", "bg-lc-crimson"],
    tagline: "text-lc-slate",
  },
  mono: { primary: "text-current", accent: "text-current", word: "", bars: ["bg-current", "bg-current", "bg-current"], tagline: "" },
};

function EmblemSvg({
  tone,
  ns,
  className,
  a11y,
}: {
  tone: LogoTone;
  ns: string;
  className: string;
  a11y?: React.SVGAttributes<SVGSVGElement>;
}) {
  if (tone === "mono") {
    return (
      <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...(a11y ?? { "aria-hidden": true })}>
        <defs>
          <mask id={`${ns}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128">
            <rect width="128" height="128" fill="#ffffff" />
            <text
              x="64"
              y="84"
              textAnchor="middle"
              fill="#000000"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontWeight="900"
              fontStyle="italic"
              fontSize="58"
              letterSpacing="-2"
            >
              AK
            </text>
          </mask>
        </defs>
        <rect x="8" y="8" width="112" height="112" rx="22" fill="currentColor" mask={`url(#${ns}-mask)`} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...(a11y ?? { "aria-hidden": true })}>
      <rect x="8" y="8" width="112" height="112" rx="22" fill="#11141C" stroke="#2D3342" strokeWidth="4" />
      <path d="M98 118 L118 98" stroke="#ff2a3c" strokeWidth="5" strokeLinecap="round" />
      <text
        x="62"
        y="84"
        textAnchor="middle"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="56"
        letterSpacing="-2"
      >
        <tspan fill="#ff2a3c">A</tspan>
        <tspan fill="#F4F6FA">K</tspan>
      </text>
    </svg>
  );
}

/**
 * The AK GAMING emblem.
 */
export const LibreCorsaMark: React.FC<LibreCorsaMarkProps> = ({
  className = "h-10 w-10",
  title = SITE_NAME,
  tone = "on-dark",
}) => {
  const uid = `ak${React.useId().replace(/[^A-Za-z0-9_-]/g, "")}`;
  const a11y = title
    ? ({ role: "img", "aria-label": title } as const)
    : ({ "aria-hidden": true } as const);
  return <EmblemSvg tone={tone} ns={uid} className={className} a11y={a11y} />;
};

/**
 * The tagline as unbreakable word groups, so a narrow screen wraps it between words only: a number keeps its unit
 * ("500 Hz") and a hyphenated word stays whole ("Open-source")
 */
const Tagline = ({ text }: { text: string }) => {
  const groups = text.split(" ").reduce<string[]>((acc, word) => {
    const prev = acc[acc.length - 1];
    if (prev !== undefined && /^\d[\d.,]*$/.test(prev)) acc[acc.length - 1] = `${prev} ${word}`;
    else acc.push(word);
    return acc;
  }, []);
  return (
    <>
      {groups.map((g, i) => (
        <React.Fragment key={i}>
          {i > 0 ? " " : null}
          <span className="whitespace-nowrap">{g}</span>
        </React.Fragment>
      ))}
    </>
  );
};

/** AK GAMING wordmark lock-up */
const Wordmark = ({ tone }: { tone: LogoTone }) => {
  const t = TONES[tone];
  return (
    <span
      className={`inline-flex items-baseline gap-[0.22em] font-black italic tracking-[0.06em] leading-none uppercase whitespace-nowrap ${t.word}`}
      role="img"
      aria-label={SITE_NAME}
    >
      <span className={t.primary}>AK</span>
      <span className={t.accent}>GAMING</span>
    </span>
  );
};

export const LibreCorsaLogo: React.FC<LibreCorsaLogoProps> = ({
  variant = "full",
  size,
  className = "",
  subtitle = LOGO_TAGLINE,
  tone = "on-dark",
}) => {
  if (variant === "mark") return <LibreCorsaMark className={className || "h-10 w-10"} tone={tone} />;
  const s = SIZES[size ?? (variant === "compact" ? "sm" : "md")];
  const t = TONES[tone];

  return (
    // A logo lock-up is not mirrored right to left: the emblem stays before the wordmark
    <div translate="no" dir="ltr" data-toast-avoid="" className={`inline-flex max-w-full items-center select-none ${s.gap} ${className}`}>
      <LibreCorsaMark className={`${s.mark} shrink-0`} title="" tone={tone} />
      <div className="flex min-w-0 flex-col justify-center">
        <div className={s.word}>
          <Wordmark tone={tone} />
        </div>
        {variant === "full" ? (
          <div className="mt-2 flex items-center gap-2">
            <span className="flex -skew-x-12 items-center gap-[3px]" aria-hidden>
              {t.bars.map((b, i) => (
                <span key={i} className={`h-[5px] w-4 ${b}`} />
              ))}
            </span>
            <span className={`font-lc-mono text-[11px] font-bold tracking-[0.24em] text-balance uppercase ${t.tagline}`}>
              <Tagline text={subtitle} />
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
};
