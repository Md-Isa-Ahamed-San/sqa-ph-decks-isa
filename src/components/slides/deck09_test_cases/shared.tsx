"use client";

import React from "react";
import { ImageOff } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon, IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

export { FramedImage, Pin } from "~/components/slides/deck03_agile/shared";
export { StepStyle, stepCls, Icon, IconBadge };

export const TOTAL = 11;
export const IMG_DIR = "/slides/09_writing_test_cases_template_priority_traceability";

/** All 2 Deck 09 images are verified in public/slides/09_writing_test_cases_template_priority_traceability/. */
export const AVAILABLE_IMAGES: Record<string, boolean> = {
  "d09_s01_1.png": true,
  "d09_s02_1.png": true,
};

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
      <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", gap: "18px", width: "100%" }}>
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
      style={{ padding: "16px 26px", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}
    >
      <span className="bangla" style={{ color: "var(--cream)", fontSize: "23px", fontWeight: 600, lineHeight: 1.45 }}>
        {children}
      </span>
    </div>
  );
}

/** 1280px 16:9 image frame with automatic filename placeholder when asset is pending (Stage 5 Rule 1). */
export function ImageSlot({
  filename,
  alt,
  splitDivider = false,
  style,
  children,
}: {
  filename: string;
  alt: string;
  splitDivider?: boolean;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  const ready = AVAILABLE_IMAGES[filename] ?? false;

  return (
    <div
      style={{
        position: "absolute",
        width: "1280px",
        aspectRatio: "1672 / 941",
        borderRadius: "20px",
        overflow: "hidden",
        border: ready
          ? "1px solid rgba(var(--accent-rgb), 0.28)"
          : "2px dashed rgba(var(--accent-rgb), 0.45)",
        background: "var(--bg-deep)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      {ready ? (
        <img
          src={`${IMG_DIR}/${filename}`}
          alt={alt}
          style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
        />
      ) : (
        <>
          {splitDivider && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "50%",
                top: "12%",
                bottom: "12%",
                width: "2px",
                background: "rgba(var(--accent-rgb), 0.35)",
              }}
            />
          )}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
              padding: "24px 36px",
              borderRadius: "16px",
              background: "var(--bg-card)",
              border: "1px solid var(--gray-line)",
              zIndex: 1,
            }}
          >
            <IconBadge icon={ImageOff} size="lg" tone="purple" />
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "22px", fontWeight: 700, color: "var(--accent)" }}>
              {filename}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)" }}>
              public/slides/09_writing_test_cases_template_priority_traceability/{filename}
            </div>
          </div>
        </>
      )}
      {children}
    </div>
  );
}
