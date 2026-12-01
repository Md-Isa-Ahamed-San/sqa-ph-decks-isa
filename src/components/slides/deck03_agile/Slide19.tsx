"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const DAYS = Array.from({ length: 10 }, (_, i) => i + 1);
// Last day lit by each step (index = step)
const MAX_DAY = [0, 1, 2, 3, 4, 5, 10];

const ROWS: { d: string; t: string; c: string }[] = [
  { d: "Day 1", t: "Planning, আর test task যোগ করা", c: "card-purple" },
  { d: "Day 1–2", t: "Test case লেখা: valid login, wrong password, আর lockout", c: "card-blue" },
  { d: "Day 3", t: "প্রথম build। rahim@test.com আর Pass@123 দিয়ে login হলো", c: "card-blue" },
  { d: "Day 4", t: "Lockout test করে BUG-45 পেল", c: "card-red" },
  { d: "Day 5", t: "Fix এল, retest পাস", c: "card-green" },
  { d: "Day 6–10", t: "বাকি AC (6–7), regression (8), DoD check (9), Review আর Retrospective (10)", c: "card-orange" },
];

export function Slide19() {
  const { currentStep, isExport } = useStep();
  const step = isExport ? 6 : currentStep;
  const lit = MAX_DAY[step] ?? 0;
  return (
    <div className="slide-pad" style={{ position: "relative", paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Mim&apos;s story · One sprint</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        Mim&apos;s <span className="hl">10 days</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>Testing পুরো sprint জুড়ে ছড়ানো</div>

      <div className={stepCls(step >= 6, "card card-green")} style={{ position: "absolute", right: "100px", top: "72px", width: "800px", padding: "14px 22px" }}>
        <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>
          <b>Bug ধরা পড়েছে তাড়াতাড়ি, তাই ঠিক করার সময় ছিল।</b>
        </div>
      </div>

      <div style={{ margin: "auto 0", zoom: 1.3, display: "flex", flexDirection: "column", gap: "16px" }}>
        <div className="reveal d4" style={{ display: "flex", gap: "8px" }}>
          {DAYS.map((d) => {
            const on = d <= lit;
            const bug = d === 4 && step >= 4 && step < 5;
            return (
              <div
                key={d}
                className="card"
                style={{ background: on ? (bug ? "var(--red-bg)" : "var(--green-glow)") : undefined, borderColor: on ? (bug ? "var(--red)" : "var(--green)") : undefined, flex: 1, padding: "10px 0", textAlign: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "20px", color: on ? "var(--cream)" : "var(--cream-dim)", transition: "background .5s, border-color .5s, color .5s" }}
              >
                {d}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {ROWS.map((r, i) => (
            <div key={r.d} className={stepCls(step >= i + 1, `card ${r.c}`)} style={{ display: "flex", gap: "18px", alignItems: "center", padding: "10px 20px" }}>
              <span style={{ width: "120px", fontFamily: "var(--font-mono)", fontSize: "20px", color: "var(--green)", fontWeight: 700 }}>{r.d}</span>
              <span className="bangla" style={{ color: "var(--cream)", fontSize: "22px", flex: 1 }}>{r.t}</span>
            </div>
          ))}
        </div>
      </div>
      <span className="page-num">19 / 22</span>
    </div>
  );
}
