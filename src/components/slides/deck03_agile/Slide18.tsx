"use client";

import React from "react";
import { Megaphone, TriangleAlert } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon, IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const DAYS = Array.from({ length: 10 }, (_, i) => i + 1);

function cellStyle(d: number): { cls: string; label: string } {
  if (d <= 8) return { cls: "card-blue", label: "Dev" };
  if (d === 9) return { cls: "card-red", label: "Test?!" };
  return { cls: "card-orange", label: "Review" };
}

export function Slide18() {
  const { currentStep, isExport } = useStep();
  const avoid = isExport || currentStep >= 1;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">The biggest trap</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        The mini-<span className="hl-red">waterfall</span> trap
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>দুই সপ্তাহের ভেতরে ছোট একটা Waterfall</div>

      <div style={{ margin: "auto 0", zoom: 1.45, display: "flex", flexDirection: "column", gap: "20px" }}>
        <div className="reveal d4" style={{ display: "flex", gap: "8px" }}>
          {DAYS.map((d) => {
            const c = cellStyle(d);
            return (
              <div key={d} className={`card ${c.cls}`} style={{ flex: 1, padding: "10px 4px", textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)" }}>Day {d}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "20px", color: "var(--cream)" }}>{c.label}</div>
              </div>
            );
          })}
        </div>

        <div className="card card-red reveal d5" style={{ display: "flex", gap: "18px", alignItems: "center", padding: "18px 24px" }}>
          <IconBadge icon={TriangleAlert} size="lg" tone="red" />
          <span className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>
            Developers সব story শেষ করল <b>Day 9-এ</b>। Mim-এর হাতে মাত্র একদিন: bug পেলে fix আর retest-এর সময় নেই, আর story DoD পাস করতে পারে না।
          </span>
        </div>

        <div className={stepCls(avoid, "card card-green")} style={{ display: "flex", gap: "18px", alignItems: "center", padding: "18px 24px" }}>
          <IconBadge icon={Megaphone} size="lg" tone="accent" />
          <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>
            <b>এড়ানোর উপায়:</b> Developers ছোট ছোট টুকরায় দেবে। আর Mim Day 3 বা 4-এ Daily Scrum-এ বলবে:{" "}
            <b>&ldquo;এখনো test করার মতো কিছু নেই, sprint-এ risk আছে।&rdquo;</b> চুপ করে বসে থাকবে না।
          </div>
        </div>
      </div>
      <span className="page-num">18 / 22</span>
    </div>
  );
}
