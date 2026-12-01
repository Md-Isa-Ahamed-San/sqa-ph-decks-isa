"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "./shared";

// left = verification (build side), right = validation (test side)
const ROWS = [
  { l: "Requirements", r: "Acceptance Testing (UAT)" },
  { l: "System Design", r: "System Testing" },
  { l: "Architecture Design", r: "Integration Testing" },
  { l: "Module Design", r: "Unit Testing" },
];

const box: React.CSSProperties = {
  width: "300px", padding: "14px 18px", borderRadius: "12px", textAlign: "center",
  fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "22px", color: "var(--cream)",
  background: "var(--bg-card)", border: "1px solid rgba(var(--accent-rgb), 0.3)",
};

export function Slide06() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad">
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Model 2</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "8px" }}>
        <span className="hl">V-Model</span> — every build step has a test step
      </h2>
      <div className="bangla reveal d3" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>বাঁ দিকে বানানো, ডান দিকে যাচাই — আর একটার সাথে আরেকটা জোড়া</div>

      <div style={{ margin: "auto 0", display: "flex", gap: "40px", alignItems: "center" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "24px" }}>
            <span className={stepCls(on(1))} style={{ color: "var(--blue)", width: "300px", textAlign: "center" }}>Verification<br /><span className="bangla" style={{ fontSize: "18px", fontWeight: 400 }}>ঠিকভাবে বানাচ্ছি তো?</span></span>
            <span className={stepCls(on(2))} style={{ color: "var(--accent)", width: "300px", textAlign: "center" }}>Validation<br /><span className="bangla" style={{ fontSize: "18px", fontWeight: 400 }}>ঠিক জিনিস বানালাম তো?</span></span>
          </div>
          {ROWS.map((row, i) => (
            <div key={row.l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: `${i * 50}px`, paddingRight: `${i * 50}px` }}>
              <div className={stepCls(on(1))} style={{ ...box, borderColor: "var(--blue)" }}>{row.l}</div>
              <div className={stepCls(on(3))} style={{ flex: 1, borderTop: "2px dashed var(--cream-muted)", margin: "0 16px" }} />
              <div className={stepCls(on(2))} style={{ ...box, borderColor: "var(--accent)" }}>{row.r}</div>
            </div>
          ))}
          <div className="reveal d5" style={{ ...box, alignSelf: "center", borderStyle: "dashed" }}>Coding</div>
        </div>
        <div className={stepCls(on(4), "card card-blue")} style={{ width: "340px", padding: "28px" }}>
          <div className="card-title" style={{ fontSize: "26px" }}>QA involvement</div>
          <div style={{ fontSize: "21px", lineHeight: 1.5, color: "var(--cream)" }}>প্রতিটা design ধাপ চলার সময়ই QA ওই ধাপের test level-এর plan করে ফেলে — coding শেষ হওয়ার পর না।</div>
        </div>
      </div>
      <div className="bottom-bar"></div>
      <span className="page-num">06 / 09</span>
    </div>
  );
}
