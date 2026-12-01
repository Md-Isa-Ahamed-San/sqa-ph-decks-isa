"use client";

import React from "react";
import { DoorOpen, FileText, Sigma } from "lucide-react";
import { Pin, IconBadge, IMG_DIR, pageNum } from "./shared";

const CHIPS = [
  { icon: DoorOpen, en: "Phases + Entry/Exit", bn: "ছয়টা phase আর শুরু-শেষের শর্ত" },
  { icon: FileText, en: "Test Plan + Deliverables", bn: "Plan আর কাজের প্রমাণ" },
  { icon: Sigma, en: "RTM + Estimation", bn: "Requirement link আর সময়ের আন্দাজ" },
];

export function Slide01() {
  return (
    <div className="slide-split" style={{ position: "relative", overflow: "hidden" }}>
      <div className="slide-brand-logo reveal d1" style={{ position: "absolute", top: "60px", right: "100px", zIndex: 3 }}>
        <img src="/ph-logo-svg/Main-White.svg" alt="Programming Hero" style={{ height: "40px", width: "auto", display: "block", opacity: 0.95 }} />
      </div>

      <div className="split-left" style={{ position: "relative", zIndex: 2, maxWidth: "420px", flex: "none" }}>
        <div className="slide-eyebrow reveal d1">Module 01 · Video 04</div>
        <h1 className="slide-title reveal-left d2" style={{ fontSize: "104px", letterSpacing: "-3px", marginBottom: "16px" }}>
          <span className="hl">STLC</span>
        </h1>
        <p className="body-text reveal-left d3" style={{ fontSize: "24px", marginBottom: "10px" }}>
          Test Deliverables &amp; Basic Test Planning
        </p>
        <p className="bangla reveal-left d4" style={{ fontSize: "22px", color: "var(--cream-muted)", marginBottom: "26px" }}>
          Testing-এর নিজের step-by-step process
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {CHIPS.map((c, i) => (
            <div key={c.en} className={`card reveal d${5 + i}`} style={{ padding: "12px 16px", display: "flex", gap: "12px", alignItems: "center" }}>
              <IconBadge icon={c.icon} size="md" tone="accent" />
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "20px", color: "var(--cream)" }}>{c.en}</div>
                <div className="bangla" style={{ fontSize: "17px", color: "var(--cream-muted)" }}>{c.bn}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", left: "540px", top: "180px", width: "1280px", aspectRatio: "1672 / 941", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(var(--accent-rgb), 0.25)" }}>
        <img src={`${IMG_DIR}/d04_s01_1.png`} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", display: "block" }} />
        <Pin x={25} y={90} on w={400} title="এলোমেলো click" sub="Random clicking" tone="card-red" />
        <Pin x={75} y={90} on w={400} title="STLC" sub="ধাপে ধাপে process" />
      </div>
      <span className="page-num" style={{ zIndex: 2 }}>{pageNum(1)}</span>
    </div>
  );
}
