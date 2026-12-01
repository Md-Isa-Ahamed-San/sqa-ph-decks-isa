"use client";

import React from "react";
import { Lightbulb, Route } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

export function Slide05() {
  const { currentStep, isExport } = useStep();
  const road = isExport || currentStep >= 1;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">A very common mix-up</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        Agile = <span className="hl">idea</span>, Scrum = <span className="hl">road</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>Agile হলো চিন্তা, Scrum হলো তার একটা রাস্তা</div>

      <div className="reveal d4" style={{ margin: "auto 0", zoom: 1.3, position: "relative", height: "520px" }}>
        <svg viewBox="0 0 1320 520" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true">
          {/* faint side roads: other frameworks */}
          <path d="M 400 260 C 580 50, 760 50, 900 120" fill="none" stroke="var(--cream-dim)" strokeWidth="6" strokeDasharray="4 16" strokeLinecap="round" />
          <path d="M 400 260 C 580 470, 760 470, 900 400" fill="none" stroke="var(--cream-dim)" strokeWidth="6" strokeDasharray="4 16" strokeLinecap="round" />
          {/* the Scrum road draws itself */}
          <path
            d="M 400 260 L 900 260"
            fill="none"
            stroke="var(--green)"
            strokeWidth="10"
            strokeLinecap="round"
            pathLength={1}
            style={{ strokeDasharray: 1, strokeDashoffset: road ? 0 : 1, transition: "stroke-dashoffset 1.4s var(--ease-out-expo)" }}
          />
        </svg>

        <div className="card card-purple" style={{ position: "absolute", left: 0, top: "130px", width: "380px", padding: "22px 24px" }}>
          <div className="card-title" style={{ fontSize: "30px", display: "flex", alignItems: "center", gap: "10px" }}><Icon icon={Lightbulb} size="lg" tone="purple" /> Agile</div>
          <div className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>ছোট step নাও, তাড়াতাড়ি feedback নাও, পরিবর্তন আসলে মানিয়ে নাও</div>
        </div>

        <div className={stepCls(road, "card card-green")} style={{ position: "absolute", right: 0, top: "110px", width: "400px", padding: "22px 24px" }}>
          <div className="card-title" style={{ fontSize: "30px", display: "flex", alignItems: "center", gap: "10px" }}><Icon icon={Route} size="lg" tone="accent" /> Scrum</div>
          <div className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>কে কী ঠিক করবে, কখন meeting, কী তৈরি হবে — এই structure দেয় Scrum</div>
        </div>

        <span style={{ position: "absolute", left: "560px", top: "26px", fontFamily: "var(--font-mono)", fontSize: "20px", color: "var(--cream-muted)" }}>Kanban</span>
        <span style={{ position: "absolute", left: "590px", top: "466px", fontFamily: "var(--font-mono)", fontSize: "20px", color: "var(--cream-muted)" }}>XP</span>
      </div>
      <span className="page-num">05 / 22</span>
    </div>
  );
}
