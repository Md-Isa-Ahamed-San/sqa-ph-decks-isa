"use client";

import React from "react";
import { Target } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const AC = [
  { n: "AC1", t: "সঠিক email আর password দিলে login হয়" },
  { n: "AC2", t: "ভুল password দিলে error দেখায়" },
  { n: "AC3", t: "পঞ্চম ভুল চেষ্টায় account lock হয়" },
  { n: "AC4", t: "Lock হলে lock message দেখায়" },
];

export function Slide08() {
  const { currentStep, isExport } = useStep();
  const ac = isExport || currentStep >= 1;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Sprint Planning · Mim&apos;s story card</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        Mim&apos;s story card: <span className="hl">LGN-12</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>Sprint Goal এক লাইনে, আর story-র নিজের শর্ত হলো AC</div>

      <div className="reveal d4" style={{ margin: "auto 0", zoom: 1.55, display: "flex", gap: "20px", alignItems: "stretch" }}>
        <div className="card card-purple" style={{ flex: 1, padding: "24px 26px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <IconBadge icon={Target} size="xl" tone="purple" />
          <div className="card-title" style={{ fontSize: "26px", marginBottom: 0 }}>Sprint Goal</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "28px", color: "var(--cream)", lineHeight: 1.3 }}>
            Secure login with 5-attempt lockout
          </div>
          <div className="bangla" style={{ color: "var(--cream-muted)", fontSize: "20px" }}>এই sprint কেন গুরুত্বপূর্ণ, সেটা এক লাইনে</div>
        </div>

        <div className="card card-blue" style={{ flex: 1.5, padding: "24px 26px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <div className="card-title" style={{ fontSize: "26px", marginBottom: 0 }}>LGN-12 · Login with lockout</div>
            <span className="tag">Story</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
            {AC.map((a, i) => (
              <div key={a.n} className={stepCls(ac, "card")} style={{ padding: "9px 14px", display: "flex", gap: "12px", alignItems: "center", transitionDelay: `${i * 120}ms` }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--green)" }}>{a.n}</span>
                <span className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>{a.t}</span>
              </div>
            ))}
          </div>
          <div className={stepCls(ac, "")} style={{ marginTop: "14px", transitionDelay: "500ms", fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)" }}>
            Test user: <span style={{ color: "var(--orange)" }}>rahim@test.com</span> / <span style={{ color: "var(--orange)" }}>Pass@123</span>
          </div>
        </div>
      </div>
      <span className="page-num">08 / 22</span>
    </div>
  );
}
