"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

export function Slide03() {
  const { currentStep, isExport } = useStep();
  const fix = isExport || currentStep >= 1;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Mim&apos;s story · Same bug, new way</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        The <span className="hl">Agile</span> way
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>ছোট ছোট টুকরায় বানাও, তাড়াতাড়ি feedback নাও</div>

      <div style={{ margin: "auto 0", zoom: 1.5, display: "flex", flexDirection: "column", gap: "26px" }}>
        <div className="reveal d4" style={{ display: "flex", gap: "18px", alignItems: "stretch" }}>
          <div className="card card-blue" style={{ flex: 2, padding: "22px 24px" }}>
            <div className="card-title" style={{ fontSize: "26px" }}>Sprint 1 · 2 weeks</div>
            <div style={{ display: "flex", gap: "14px", marginTop: "10px" }}>
              <div className="card" style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)" }}>Week 1</div>
                <div className="card-body" style={{ color: "var(--cream)" }}>Basic Login তৈরি, Mim সাথে সাথে test করে</div>
                <div className="tag" style={{ marginTop: "10px", color: "var(--red)" }}>Lockout bug found</div>
              </div>
              <div className="card" style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)" }}>Week 2</div>
                <div className="card-body" style={{ color: "var(--cream)" }}>Fix-এর plan, বাকি কাজ চলে</div>
              </div>
            </div>
          </div>
          <div className={stepCls(fix, "card card-green")} style={{ flex: 1, padding: "22px 24px" }}>
            <div className="card-title" style={{ fontSize: "26px", display: "flex", alignItems: "center", gap: "10px" }}>
              <Icon icon={CheckCircle2} size="md" tone="accent" /> Sprint 2
            </div>
            <div className="card-body" style={{ color: "var(--cream)", marginTop: "10px" }}>Unlock email যোগ হলো</div>
          </div>
        </div>

        <div className={stepCls(fix, "card card-green")} style={{ display: "flex", gap: "24px", alignItems: "center", padding: "22px 26px" }}>
          <div className="bangla" style={{ flex: 1, color: "var(--cream)", fontSize: "21px" }}>
            Product Owner: <b>&ldquo;ঠিক আছে, একটা unlock email যোগ করো।&rdquo;</b>
            <br />
            সমস্যা একই, কিন্তু feedback আগে এসেছে বলে ঠিক করার খরচ অনেক কম।
          </div>
          <div style={{ width: "300px" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)", marginBottom: "8px" }}>COST TO FIX</div>
            <div style={{ height: "20px", borderRadius: "10px", background: "var(--gray-line)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: fix ? "14%" : "0%", background: "var(--green)", transition: "width 1.2s var(--ease-out-expo)" }} />
            </div>
          </div>
        </div>
      </div>
      <span className="page-num">03 / 22</span>
    </div>
  );
}
