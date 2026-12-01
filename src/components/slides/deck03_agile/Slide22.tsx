"use client";

import React from "react";
import { Lightbulb, Route } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

export function Slide22() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Recap</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        The whole <span className="hl">picture</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>সব মিলিয়ে ছবিটা এরকম</div>

      <div style={{ margin: "auto 0", zoom: 1.2, display: "flex", flexDirection: "column", gap: "14px" }}>
        <div className="card card-purple reveal d4" style={{ display: "flex", gap: "14px", alignItems: "center", padding: "14px 22px" }}>
          <Icon icon={Lightbulb} size="lg" tone="purple" />
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "28px", color: "var(--cream)" }}>Agile</span>
          <span className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>= চিন্তা</span>
        </div>

        <div className="card card-green reveal d5" style={{ padding: "16px 20px" }}>
          <div style={{ display: "flex", gap: "14px", alignItems: "center", marginBottom: "12px" }}>
            <Icon icon={Route} size="lg" tone="accent" />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "28px", color: "var(--cream)" }}>Scrum</span>
            <span className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>= একটা framework</span>
          </div>
          <div style={{ display: "flex", gap: "14px" }}>
            <div className={stepCls(on(1), "card")} style={{ flex: 1, padding: "14px 16px" }}>
              <div className="card-title" style={{ fontSize: "24px" }}>3 Accountabilities</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "21px", color: "var(--cream)", lineHeight: 1.5 }}>PO · SM · Developers<br /><span className="bangla" style={{ color: "var(--green)", fontSize: "20px" }}>QA আছে Developers-এ</span></div>
            </div>
            <div className={stepCls(on(2), "card")} style={{ flex: 1, padding: "14px 16px" }}>
              <div className="card-title" style={{ fontSize: "24px" }}>3 Artifacts</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "21px", color: "var(--cream)", lineHeight: 1.5 }}>Product Backlog<br />Sprint Backlog<br />Increment</div>
              <div className={stepCls(on(3), "tag")} style={{ marginTop: "8px", color: "var(--green)" }}>নিয়ম: Definition of Done</div>
            </div>
            <div className={stepCls(on(4), "card")} style={{ flex: 1, padding: "14px 16px" }}>
              <div className="card-title" style={{ fontSize: "24px" }}>4 Events</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "21px", color: "var(--cream)", lineHeight: 1.5 }}>Planning · Daily Scrum<br />Review · Retrospective<br /><span style={{ color: "var(--cream-muted)" }}>+ Refinement</span></div>
            </div>
          </div>
        </div>

        <div className={stepCls(on(5), "card card-orange")} style={{ padding: "14px 22px" }}>
          <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>
            Mim প্রতিটায় আছে: <b>task আর AC · blocker আর bug · verified তথ্য · quality-র data</b>
          </div>
          <div className="bangla" style={{ color: "var(--cream)", fontSize: "26px", marginTop: "6px", fontWeight: 700 }}>
            QA শেষে একা না, পুরো sprint জুড়ে team-এর সাথে।
          </div>
        </div>
      </div>
      <span className="page-num">22 / 22</span>
    </div>
  );
}
