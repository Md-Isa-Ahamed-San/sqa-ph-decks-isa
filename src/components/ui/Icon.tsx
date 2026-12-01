"use client";

/**
 * Icon.tsx — The ONE icon system for every slide.
 *
 * Rule (enforced by the Design System Contract): slides render icons ONLY through
 * <Icon> / <IconBadge>, using lucide-react glyphs. Never drop raw emoji, inline
 * <svg>, or a second icon pack into a slide — that is the #1 source of drift.
 *
 * Usage:
 *   import { ShieldCheck } from "lucide-react";
 *   import { Icon, IconBadge } from "~/components/ui/Icon";
 *
 *   <Icon icon={ShieldCheck} size="lg" tone="accent" />
 *   <IconBadge icon={ShieldCheck} size="lg" tone="accent" />   // tinted rounded square
 *
 * Color comes from CSS variables, so icons re-tint automatically across all themes
 * (press T) — no per-theme overrides needed.
 */

import React from "react";
import type { LucideIcon } from "lucide-react";

/** Semantic tones mapped to theme CSS variables (never hardcode hex). */
export type IconTone =
  | "accent"
  | "current" // inherit parent `color` (currentColor) — for stateful diagram icons
  | "contrast" // dark glyph for use ON a solid accent fill (result blocks, solid pills)
  | "cream"
  | "muted"
  | "dim"
  | "red"
  | "blue"
  | "orange"
  | "purple"
  | "cyan"
  | "pink";

/** Fixed size steps — keeps icon scale uniform deck-wide. */
export type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_PX: Record<IconSize, number> = {
  xs: 16, // inside small pills / badges / dense node markers
  sm: 20, // inline with body text / pills
  md: 24, // card headers, list rows
  lg: 32, // feature cards
  xl: 48, // hero / single-focus moments
};

const TONE_COLOR: Record<IconTone, string> = {
  accent: "var(--accent)",
  current: "currentColor",
  contrast: "var(--accent-contrast-text)",
  cream: "var(--cream)",
  muted: "var(--cream-muted)",
  dim: "var(--cream-dim)",
  red: "var(--red)",
  blue: "var(--blue)",
  orange: "var(--orange)",
  purple: "var(--purple)",
  cyan: "var(--qc-accent)",
  pink: "var(--test-accent)",
};

/** Badge tint (bg + border) per tone, expressed via rgba on theme RGB triples. */
const TONE_RGB: Record<IconTone, string> = {
  accent: "var(--accent-rgb)",
  current: "255, 255, 255",
  contrast: "10, 5, 24",
  cream: "237, 233, 254",
  muted: "165, 160, 200",
  dim: "110, 104, 152",
  red: "239, 68, 68",
  blue: "96, 165, 250",
  orange: "245, 158, 11",
  purple: "167, 139, 250",
  cyan: "var(--qc-accent-rgb)",
  pink: "var(--test-accent-rgb)",
};

export interface IconProps {
  icon: LucideIcon;
  size?: IconSize;
  tone?: IconTone;
  /** Override stroke weight only when a glyph genuinely needs it. */
  strokeWidth?: number;
  className?: string;
  "aria-label"?: string;
}

/** Bare glyph. Locked strokeWidth 1.75, theme-tinted via currentColor. */
export function Icon({
  icon: Glyph,
  size = "md",
  tone = "accent",
  strokeWidth = 1.75,
  className,
  "aria-label": ariaLabel,
}: IconProps) {
  const px = SIZE_PX[size];
  return (
    <Glyph
      size={px}
      strokeWidth={strokeWidth}
      color={TONE_COLOR[tone]}
      className={className}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
    />
  );
}

export interface IconBadgeProps extends IconProps {
  /** Rounded-square padding scale; follows icon size by default. */
  radius?: number;
}

/**
 * IconBadge — icon inside a soft tinted rounded square.
 * Replaces the old "emoji-in-a-circle" pattern with a crisp, uniform treatment.
 */
export function IconBadge({
  icon,
  size = "lg",
  tone = "accent",
  strokeWidth = 1.75,
  radius,
  className,
  "aria-label": ariaLabel,
}: IconBadgeProps) {
  const px = SIZE_PX[size];
  const box = px + 24; // consistent breathing room around the glyph
  const rgb = TONE_RGB[tone];
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: box,
        height: box,
        borderRadius: radius ?? 14,
        background: `rgba(${rgb}, 0.1)`,
        border: `1px solid rgba(${rgb}, 0.25)`,
        flexShrink: 0,
      }}
    >
      <Icon
        icon={icon}
        size={size}
        tone={tone}
        strokeWidth={strokeWidth}
        aria-label={ariaLabel}
      />
    </span>
  );
}
