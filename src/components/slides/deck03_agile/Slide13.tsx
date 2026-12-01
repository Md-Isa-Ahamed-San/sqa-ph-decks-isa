"use client";

import React from "react";
import { Lock, Timer, Undo2 } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const WEEKS = [
  { w: "Week 1", days: [1, 2, 3, 4, 5] },
  { w: "Week 2", days: [6, 7, 8, 9, 10] },
];

export function Slide13() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Scrum · The Sprint</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        The Sprint is a <span className="hl">time box</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>এক মাস বা তার কম — দৈর্ঘ্য team নিজে ঠিক করে</div>

      <div style={{ margin: "auto 0", zoom: 1.55, display: "flex", flexDirection: "column", gap: "20px" }}>
        <div className="card card-blue reveal d4" style={{ padding: "20px 24px" }}>
          <div className="card-title" style={{ fontSize: "26px", display: "flex", alignItems: "center", gap: "10px" }}>
            <Icon icon={Timer} size="md" tone="blue" /> Mim&apos;s Sprint 1 · 2 সপ্তাহ = 10 দিন
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {WEEKS.map((wk) => (
              <div key={wk.w} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span style={{ width: "86px", fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)" }}>{wk.w}</span>
                {wk.days.map((d) => (
                  <div key={d} className="card" style={{ flex: 1, padding: "8px 0", textAlign: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "20px", color: "var(--cream)" }}>Day {d}</div>
                ))}
              </div>
            ))}
            <div className={stepCls(on(1), "")} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <span style={{ width: "86px", fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--red)" }}>Extra?</span>
              <div style={{ flex: 1, padding: "8px 0", textAlign: "center", border: "2px dashed var(--red)", borderRadius: "14px", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "20px", color: "var(--red)" }}>Day 11</div>
              <div style={{ flex: 4, display: "flex", gap: "10px", alignItems: "center", paddingLeft: "10px" }}>
                <Icon icon={Lock} size="md" tone="red" />
                <span className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>Sprint-এর দৈর্ঘ্য বাড়ানো হয় না, কাজ বাকি থাকলেও না</span>
              </div>
            </div>
          </div>
        </div>

        <div className={stepCls(on(2), "card card-green")} style={{ display: "flex", gap: "18px", alignItems: "center", padding: "18px 24px" }}>
          <div className="card" style={{ padding: "10px 16px", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "22px", color: "var(--cream)" }}>Unfinished story</div>
          <Icon icon={Undo2} size="lg" tone="accent" />
          <div className="card" style={{ padding: "10px 16px", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "22px", color: "var(--green)" }}>Product Backlog</div>
          <span className="bangla" style={{ color: "var(--cream)", fontSize: "21px", flex: 1 }}>বাকি story ফিরে যায়, সাধারণত পরে নতুন করে plan হয়</span>
        </div>
      </div>
      <span className="page-num">13 / 22</span>
    </div>
  );
}
