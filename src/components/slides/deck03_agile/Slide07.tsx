"use client";

import React from "react";
import { ArrowRight, ClipboardList, Package, Target } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const BACKLOG = ["Login", "Registration", "Profile", "Checkout"];

function Arrow({ on }: { on: boolean }) {
  return <div className={stepCls(on, "")} style={{ alignSelf: "center" }}><Icon icon={ArrowRight} size="xl" tone="accent" /></div>;
}

export function Slide07() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Scrum artifacts</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        Three <span className="hl">artifacts</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>Team কী নিয়ে কাজ করে, আর কী তৈরি হয়</div>

      <div className="reveal d4" style={{ margin: "auto 0", zoom: 1.5, display: "flex", gap: "12px", alignItems: "stretch" }}>
        <div className="card card-purple" style={{ flex: 1.2, padding: "22px 22px" }}>
          <div className="card-title" style={{ fontSize: "26px", display: "flex", alignItems: "center", gap: "10px" }}><Icon icon={ClipboardList} size="md" tone="purple" /> Product Backlog</div>
          <div className="bangla" style={{ color: "var(--cream-muted)", marginBottom: "12px", fontSize: "20px" }}>সব কাজের সাজানো list, PO value অনুযায়ী সাজায়</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
            {BACKLOG.map((b, i) => (
              <div key={b} className="card" style={{ padding: "9px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", borderColor: i === 0 && on(1) ? "var(--green)" : undefined, transition: "border-color .5s" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "22px", color: "var(--cream)" }}>{i + 1}. {b}</span>
                {i === 0 && <span className={stepCls(on(1), "tag")}>এই sprint-এ</span>}
              </div>
            ))}
          </div>
        </div>

        <Arrow on={on(1)} />

        <div className={stepCls(on(1), "card card-blue")} style={{ flex: 1, padding: "22px 22px" }}>
          <div className="card-title" style={{ fontSize: "26px", display: "flex", alignItems: "center", gap: "10px" }}><Icon icon={Target} size="md" tone="blue" /> Sprint Backlog</div>
          <div className="bangla" style={{ color: "var(--cream-muted)", marginBottom: "12px", fontSize: "20px" }}>এই sprint-এর জন্য বেছে নেওয়া কাজ</div>
          <div className="card" style={{ padding: "9px 14px", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "22px", color: "var(--cream)" }}>Login</div>
        </div>

        <Arrow on={on(2)} />

        <div className={stepCls(on(2), "card card-green")} style={{ flex: 1, padding: "22px 22px" }}>
          <div className="card-title" style={{ fontSize: "26px", display: "flex", alignItems: "center", gap: "10px" }}><Icon icon={Package} size="md" tone="accent" /> Increment</div>
          <div className="bangla" style={{ color: "var(--cream-muted)", marginBottom: "12px", fontSize: "20px" }}>Sprint শেষে যা সত্যিই তৈরি হলো</div>
          <div className="card" style={{ padding: "9px 14px", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "22px", color: "var(--green)" }}>✓ Working Login</div>
          <div className="bangla" style={{ color: "var(--cream-muted)", fontSize: "20px", marginTop: "12px" }}>Registration তখনো backlog-এই থাকে</div>
        </div>
      </div>
      <span className="page-num">07 / 22</span>
    </div>
  );
}
