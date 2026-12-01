"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "./shared";

const LOOPS = [
  { n: 1, adds: "Login", pct: 33 },
  { n: 2, adds: "Product list", pct: 66 },
  { n: 3, adds: "Checkout", pct: 100 },
];
const LOOP_STEPS = ["Plan", "Build", "Test", "Review"];

export function Slide07() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad">
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Model 3</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "8px" }}>
        <span className="hl">Iterative &amp; Incremental</span> — small loops, growing product
      </h2>
      <div className="bangla reveal d3" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>প্রতি loop-এ একটু একটু করে বানাও, test করো, feedback নাও</div>

      <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", gap: "32px" }}>
        <div style={{ display: "flex", gap: "24px" }}>
          {LOOPS.map((l) => (
            <div key={l.n} className={stepCls(on(l.n), "card card-orange")} style={{ flex: 1, padding: "26px" }}>
              <div className="card-title" style={{ fontSize: "26px" }}>Iteration {l.n} → adds <span className="hl">{l.adds}</span></div>
              <div style={{ display: "flex", gap: "8px", margin: "14px 0" }}>
                {LOOP_STEPS.map((s) => (
                  <span key={s} style={{ flex: 1, textAlign: "center", padding: "8px 4px", borderRadius: "8px", background: "var(--bg-card)", fontSize: "18px", color: "var(--cream)" }}>{s}</span>
                ))}
              </div>
              <div style={{ height: "14px", borderRadius: "7px", background: "var(--bg-card)" }}>
                <div style={{ width: `${l.pct}%`, height: "100%", borderRadius: "7px", background: "var(--orange)" }} />
              </div>
              <div style={{ fontSize: "18px", color: "var(--cream-muted)", marginTop: "8px" }}>Working product so far</div>
            </div>
          ))}
        </div>
        <div className={stepCls(on(3), "card card-blue")} style={{ padding: "24px 32px", fontSize: "22px", lineHeight: 1.5, color: "var(--cream)" }}>
          <b>QA প্রতিটা iteration-এর ভেতরেই test করে</b> — আর প্রতিবার পুরোনো feature-ও আবার check করে (Regression)। Early feedback পাওয়া যায়, তাই বদল করা সস্তা।
        </div>
      </div>
      <div className="bottom-bar"></div>
      <span className="page-num">07 / 09</span>
    </div>
  );
}
