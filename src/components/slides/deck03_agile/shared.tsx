"use client";

import React from "react";
import { stepCls } from "~/components/slides/deck02_sdlc/shared";

/** Image card (16:9) placed under the slide header; children are overlays positioned in % of the image. */
export function FramedImage({ src, width, top, children }: { src: string; width: number; top: number; children?: React.ReactNode }) {
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: `${top}px`,
        width: `${width}px`,
        aspectRatio: "1672 / 941",
        transform: "translateX(-50%)",
        borderRadius: "20px",
        overflow: "hidden",
        border: "1px solid rgba(var(--accent-rgb), 0.25)",
      }}
    >
      <img src={src} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", display: "block" }} />
      {children}
    </div>
  );
}

/** Label pinned at x/y (% of the image). Fades in when `on` is true. Sized for phone screens. */
export function Pin({ x, y, on, w, title, sub, tone = "card-green" }: { x: number; y: number; on: boolean; w: number; title: string; sub?: string; tone?: string }) {
  return (
    <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: `${w}px`, transform: "translate(-50%, -50%)" }}>
      <div className={stepCls(on, `card ${tone}`)} style={{ padding: "12px 18px", textAlign: "center", background: "var(--bg-card)" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "26px", color: "var(--cream)", lineHeight: 1.25 }}>{title}</div>
        {sub && <div className="bangla" style={{ fontSize: "22px", color: "var(--cream-muted)" }}>{sub}</div>}
      </div>
    </div>
  );
}
