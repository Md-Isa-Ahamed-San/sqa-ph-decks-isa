"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon, IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

export { FramedImage, Pin } from "~/components/slides/deck03_agile/shared";
export { StepStyle, stepCls, Icon, IconBadge };

export const TOTAL = 10;
export const IMG_DIR = "/slides/07_requirements_analysis_user_stories";

export type Tone = "green" | "blue" | "orange" | "purple" | "red";

/** Returns `on(n)`: true once step n is reached (always true in export). */
export function useOn() {
  const { currentStep, isExport } = useStep();
  return (n: number) => isExport || currentStep >= n;
}

export const pageNum = (n: number) => `${String(n).padStart(2, "0")} / ${TOTAL}`;

/** Standard safe-area slide frame (x: 100–1820, y: 72–940, 100px bottom nav clearance). */
export function Frame({
  n,
  eyebrow,
  title,
  bn,
  children,
}: {
  n: number;
  eyebrow: string;
  title: React.ReactNode;
  bn: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="slide-pad"
      style={{
        paddingTop: "var(--slide-pad-top, 72px)",
        paddingBottom: "var(--slide-pad-bottom, 140px)",
        paddingLeft: "var(--slide-pad-x, 100px)",
        paddingRight: "var(--slide-pad-x, 100px)",
      }}
    >
      <StepStyle />
      <div className="slide-eyebrow reveal d1">{eyebrow}</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "42px", marginBottom: "6px" }}>
        {title}
      </h2>
      <div className="bangla reveal d3" style={{ fontSize: "22px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
        {bn}
      </div>
      <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", gap: "20px", width: "100%" }}>
        {children}
      </div>
      <span className="page-num">{pageNum(n)}</span>
    </div>
  );
}

/** Image-slide header (image sits below header inside safe area). */
export function ImageHeader({
  n,
  eyebrow,
  title,
  bn,
}: {
  n: number;
  eyebrow: string;
  title: React.ReactNode;
  bn: string;
}) {
  return (
    <>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">{eyebrow}</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "42px", marginBottom: "6px" }}>
        {title}
      </h2>
      <div className="bangla reveal d3" style={{ fontSize: "22px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
        {bn}
      </div>
      <span className="page-num">{pageNum(n)}</span>
    </>
  );
}

/** Full-width takeaway / golden-rule chip. */
export function Chip({
  on,
  tone = "purple",
  children,
}: {
  on: boolean;
  tone?: Tone;
  children: React.ReactNode;
}) {
  return (
    <div
      className={stepCls(on, `card card-${tone}`)}
      style={{ padding: "18px 28px", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}
    >
      <span className="bangla" style={{ color: "var(--cream)", fontSize: "24px", fontWeight: 600, lineHeight: 1.45 }}>
        {children}
      </span>
    </div>
  );
}
