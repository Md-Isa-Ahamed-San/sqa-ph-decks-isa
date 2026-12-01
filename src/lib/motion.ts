/**
 * motion.ts — Single source of truth for deck motion.
 *
 * Every slide animation (CSS reveals, StepReveal, GSAP timelines) must pull its
 * easing / duration / stagger from here so the whole 54-video course feels like
 * one system. Do NOT hardcode cubic-beziers or ad-hoc durations in slides.
 *
 * - Non-stepped entrance  -> CSS `className="reveal dN"` (keyed to `.slide.visible`).
 *   The `--ease-out-expo` var in globals.css mirrors EASE_OUT_EXPO below.
 * - Stepped reveal         -> <StepReveal step={n}> (consumes DUR.step + EASE_OUT_EXPO).
 * - Choreographed sequence -> GSAP timeline with GSAP_DEFAULTS.
 */

/** Primary entrance/settle curve. Mirrors CSS `--ease-out-expo`. */
export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Playful overshoot for emphasis / badges / pills. Mirrors CSS `--ease-spring`. */
export const EASE_SPRING: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

/** Canonical durations (seconds). */
export const DUR = {
  /** Non-stepped CSS entrance (matches .reveal transition in globals.css). */
  reveal: 0.7,
  /** Stepped reveal via <StepReveal> — quick so step advances feel responsive. */
  step: 0.35,
  /** Emphasis pop (scale/badge). */
  emphasis: 0.4,
} as const;

/** Stagger between sibling items in an orchestrated sequence (seconds). */
export const STAGGER = 0.08;

/** GSAP timeline defaults — pass as `gsap.timeline({ defaults: GSAP_DEFAULTS })`. */
export const GSAP_DEFAULTS = {
  ease: "power3.out",
  duration: DUR.step,
} as const;

/** GSAP easing aliases so slides never invent their own strings. */
export const GSAP_EASE = {
  out: "power3.out",
  inOut: "power2.inOut",
  spring: "back.out(1.6)",
} as const;
