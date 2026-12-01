"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "./shared";

const FLOW = ["Requirements", "Design", "Build", "Test", "Deploy", "Maintain"];

const CARDS = [
  { t: "Pros", color: "card-green", items: ["সহজ, তাই manage করাও সহজ", "প্রতিটা phase শেষে পরিষ্কার document থাকে", "Requirements আগে থেকে ঠিক থাকলে ভালো কাজ করে"] },
  { t: "Cons", color: "card-red", items: ["Testing শুরু হয় অনেক দেরিতে — দেরিতে পাওয়া bug ঠিক করতে খরচ বেশি", "Requirements বদলানো কঠিন", "চালু software পাওয়া যায় একদম শেষে"] },
  { t: "QA involvement", color: "card-blue", items: ["QA প্রায় সবসময় Test phase-এ এসে যোগ দেয়", "Document review হয় শুধু team চাইলে"] },
];

export function Slide05() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad">
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Model 1</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "8px" }}>
        <span className="hl">Waterfall</span> — one straight line
      </h2>
      <div className="bangla reveal d3" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>এক ধাপ শেষ না হলে পরের ধাপ শুরু হয় না</div>

      <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", gap: "40px" }}>
        <div className="reveal d4" style={{ display: "flex", gap: "12px", alignItems: "flex-start", paddingBottom: "110px" }}>
          {FLOW.map((f, i) => (
            <div key={f} style={{ flex: 1, marginTop: `${i * 22}px`, padding: "16px 12px", textAlign: "center", borderRadius: "12px", background: "var(--bg-card)", border: "1px solid rgba(var(--accent-rgb), 0.3)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "22px", color: "var(--cream)" }}>
              {f}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          {CARDS.map((c, i) => (
            <div key={c.t} className={stepCls(on(i + 1), `card ${c.color}`)} style={{ flex: 1, padding: "28px" }}>
              <div className="card-title" style={{ fontSize: "26px" }}>{c.t}</div>
              <ul style={{ margin: 0, paddingLeft: "22px", fontSize: "21px", lineHeight: 1.5, color: "var(--cream)" }}>
                {c.items.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="bottom-bar"></div>
      <span className="page-num">05 / 09</span>
    </div>
  );
}
