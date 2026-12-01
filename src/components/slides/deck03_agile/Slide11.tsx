"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import { ClipboardList, Package, Rocket } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

function Gate({ label, dashed, color }: { label: string; dashed?: boolean; color: string }) {
  return (
    <div style={{ width: "140px", height: "180px", borderRadius: "70px 70px 0 0", border: `6px ${dashed ? "dashed" : "solid"} ${color}`, borderBottom: "none", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "16px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "34px", color }}>
      {label}
    </div>
  );
}

function Box({ icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <div className="card" style={{ width: "240px", height: "130px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", textAlign: "center" }}>
      <Icon icon={icon} size="lg" tone="accent" />
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "22px", color: "var(--cream)" }}>{text}</div>
    </div>
  );
}

export function Slide11() {
  const { currentStep, isExport } = useStep();
  const dod = isExport || currentStep >= 1;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Ready vs Done</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        Door <span className="hl">in</span>, door <span className="hl">out</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>ঢোকার দরজা DoR, বেরোনোর দরজা DoD</div>

      <div style={{ margin: "auto 0", zoom: 1.3, display: "flex", flexDirection: "column", gap: "26px" }}>
        <div className="reveal d4" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <Box icon={ClipboardList} text="Backlog story" />
          <Gate label="DoR" dashed color="var(--blue)" />
          <Box icon={Rocket} text="Sprint work" />
          <div className={stepCls(dod, "")}><Gate label="DoD" color="var(--green)" /></div>
          <div className={stepCls(dod, "")}><Box icon={Package} text="Increment" /></div>
        </div>

        <div style={{ display: "flex", gap: "20px" }}>
          <div className="card card-blue reveal d5" style={{ flex: 1, padding: "20px 22px" }}>
            <div className="card-title" style={{ fontSize: "26px" }}>Definition of Ready</div>
            <div className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>Story sprint-এ ঢোকার আগে ready কিনা: AC লেখা আছে, test data আছে, estimate আছে (LGN-12)।</div>
            <span className="tag bangla" style={{ marginTop: "10px", color: "var(--blue)", fontSize: "16px" }}>অনেক team-এর নিজের practice · Scrum Guide-এ নেই</span>
          </div>
          <div className={stepCls(dod, "card card-green")} style={{ flex: 1, padding: "20px 22px" }}>
            <div className="card-title" style={{ fontSize: "26px" }}>Definition of Done</div>
            <div className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>Sprint শেষে কাজ সত্যিই শেষ কিনা। এটা Increment-এর জন্য Scrum-এর official commitment।</div>
            <span className="tag bangla" style={{ marginTop: "10px", color: "var(--green)", fontSize: "16px" }}>Scrum-এর official অংশ</span>
          </div>
        </div>

        <div className={stepCls(dod, "bangla")} style={{ textAlign: "center", fontSize: "24px", color: "var(--cream)" }}>
          DoR মানে <b>ঢোকার আগে ready?</b> &nbsp;·&nbsp; DoD মানে <b>বেরোনোর আগে done?</b>
        </div>
      </div>
      <span className="page-num">11 / 22</span>
    </div>
  );
}
