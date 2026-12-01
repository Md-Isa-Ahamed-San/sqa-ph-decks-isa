"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "./shared";

const ROWS = ["Flow", "Pros", "Cons", "QA involvement", "Best for"];
const MODELS = [
  { name: "Waterfall", cells: ["সোজা এক লাইনে — এক phase শেষ হলে পরের phase", "সহজ, document পরিষ্কার", "Testing দেরিতে, বদলানো কঠিন", "প্রায় শুধু Test phase-এ", "Requirements পরিষ্কার ও fixed"] },
  { name: "V-Model", cells: ["লাইনটা V আকারে — প্রতি build ধাপের সাথে একটা test ধাপ", "শুরু থেকেই test plan, check পরিষ্কার", "Rigid, বদলাতে খরচ বেশি", "Design phase থেকেই test plan", "Requirements পরিষ্কার, high-risk system"] },
  { name: "Iterative", cells: ["ছোট ছোট loop, প্রতিবার product একটু বড় হয়", "Early feedback, বদল সামলানো সহজ", "কাছ থেকে manage করতে হয়", "প্রতিটা loop-এর ভেতরেই testing", "Requirements বারবার বদলায়"] },
];

const cell: React.CSSProperties = { padding: "12px 16px", fontSize: "20px", lineHeight: 1.4, color: "var(--cream)", borderTop: "1px solid rgba(var(--accent-rgb), 0.15)" };

export function Slide08() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad">
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Walkthrough</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "8px" }}>
        SDLC <span className="hl">Comparison Sheet</span>
      </h2>
      <div style={{ margin: "auto 0", display: "grid", gridTemplateColumns: "220px repeat(3, 1fr)", borderRadius: "14px", border: "1px solid rgba(var(--accent-rgb), 0.25)", background: "var(--bg-card)", overflow: "hidden" }}>
        <div style={{ ...cell, borderTop: "none" }} />
        {MODELS.map((m, i) => (
          <div key={m.name} className={stepCls(on(i + 1))} style={{ ...cell, borderTop: "none", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "26px", color: "var(--accent)" }}>{m.name}</div>
        ))}
        {ROWS.map((r, ri) => (
          <React.Fragment key={r}>
            <div style={{ ...cell, fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--cream-muted)" }}>{r}</div>
            {MODELS.map((m, i) => (
              <div key={m.name} className={stepCls(on(i + 1))} style={cell}>{m.cells[ri]}</div>
            ))}
          </React.Fragment>
        ))}
      </div>
      <div className="bottom-bar"></div>
      <span className="page-num">08 / 09</span>
    </div>
  );
}
