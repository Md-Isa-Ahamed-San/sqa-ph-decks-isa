"use client";

import React from "react";
import { Bug, GitFork, Scale } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon, IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

export function Slide20() {
  const { currentStep, isExport } = useStep();
  const fork = isExport || currentStep >= 1;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">What if…</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        If BUG-45 appears on <span className="hl-red">Day 9</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>উল্টোটা ভাবো: bug যদি দেরিতে ধরা পড়ত</div>

      <div style={{ margin: "auto 0", zoom: 1.4, display: "flex", flexDirection: "column", gap: "18px" }}>
        <div className="card card-red reveal d4" style={{ display: "flex", gap: "18px", alignItems: "center", padding: "18px 24px" }}>
          <IconBadge icon={Bug} size="lg" tone="red" />
          <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>
            <b>BUG-45, Day 9।</b> Fix আর retest-এর সময় হয়তো থাকত না, আর story DoD পাস করত না।
          </div>
        </div>

        <div className={stepCls(fork, "")} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", gap: "14px", alignItems: "center", justifyContent: "center" }}>
            <Icon icon={GitFork} size="lg" tone="accent" />
            <span className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}><b>Team আর PO খোলাখুলি ঠিক করে</b> — এটা একটা সচেতন সিদ্ধান্ত, চুপচাপ skip করা না</span>
          </div>
          <div style={{ display: "flex", gap: "16px" }}>
            <div className="card card-green" style={{ flex: 1, padding: "16px 20px", textAlign: "center" }}>
              <div className="card-title" style={{ fontSize: "24px", marginBottom: 0 }}>এখনই fix করব</div>
            </div>
            <div className="card card-blue" style={{ flex: 1, padding: "16px 20px", textAlign: "center" }}>
              <div className="card-title" style={{ fontSize: "24px", marginBottom: 0 }}>Bug log করে পরের sprint-এ plan করব</div>
            </div>
          </div>
          <div className="card card-purple" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "16px 22px" }}>
            <IconBadge icon={Scale} size="md" tone="purple" />
            <div className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>
              Mim-এর কাজ: <b>steps to reproduce, impact, আর DoD-র কথা</b> পরিষ্কার বলা। সিদ্ধান্ত team-এর, কিন্তু ঝুঁকিটা সবার সামনে থাকবে।
            </div>
          </div>
        </div>
      </div>
      <span className="page-num">20 / 22</span>
    </div>
  );
}
