"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const COLS = ["To Do", "In Progress", "In Testing", "Done"];

export function Slide21() {
  const { currentStep, isExport } = useStep();
  const step = isExport ? 3 : currentStep;
  const lgnCol = step >= 3 ? 3 : step >= 1 ? 2 : 0;
  const bugCol = step >= 3 ? 3 : 2;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Sprint board · Nothing live, just the idea</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        The sprint <span className="hl">board</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>LGN-12 শুরু থেকে Done পর্যন্ত, বোর্ডে</div>

      <div style={{ margin: "auto 0", zoom: 1.3, display: "flex", flexDirection: "column", gap: "16px" }}>
        <div className="reveal d4" style={{ position: "relative", height: "300px", display: "flex", gap: "12px" }}>
          {COLS.map((c) => (
            <div key={c} className="card" style={{ flex: 1, padding: "12px 14px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)", textTransform: "uppercase" }}>{c}</div>
            </div>
          ))}
          {/* LGN-12 card */}
          <div className={`card ${step >= 3 ? "card-green" : "card-blue"}`} style={{ position: "absolute", top: "56px", width: "calc(25% - 22px)", left: `calc(${lgnCol} * (25% + 3px) + 10px)`, transition: "left .8s var(--ease-out-expo), background .5s", padding: "12px 14px" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "22px", color: "var(--cream)" }}>LGN-12</div>
            <div className="bangla" style={{ fontSize: "19px", color: "var(--cream)" }}>Login with lockout</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--green)", marginTop: "4px" }}>
              {step >= 3 ? "DoD ✓ · Day 9" : step >= 1 ? "AC1 ✓ · Day 3" : "Day 1"}
            </div>
          </div>
          {/* BUG-45 card */}
          <div className={stepCls(step >= 2, step >= 3 ? "card card-green" : "card card-red")} style={{ position: "absolute", top: "176px", width: "calc(25% - 22px)", left: `calc(${bugCol} * (25% + 3px) + 10px)`, transition: "left .8s var(--ease-out-expo), opacity .6s", padding: "12px 14px" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "22px", color: "var(--cream)" }}>BUG-45</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: step >= 3 ? "var(--green)" : "var(--red)" }}>{step >= 3 ? "Closed · Day 5" : "Open · Day 4"}</div>
          </div>
        </div>

        <div className={stepCls(step >= 2, "card card-red")} style={{ padding: "16px 22px" }}>
          <div className="card-title" style={{ fontSize: "24px", marginBottom: "6px" }}>BUG-45 · linked to LGN-12</div>
          <div className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>
            <b>Steps:</b> ৫ বার ভুল password দিয়ে login · <b>Expected:</b> পঞ্চম চেষ্টায় lock · <b>Actual:</b> ষষ্ঠ চেষ্টাও চলছে
          </div>
        </div>
      </div>
      <span className="page-num">21 / 22</span>
    </div>
  );
}
