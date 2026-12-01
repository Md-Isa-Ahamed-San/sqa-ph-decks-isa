"use client";

import React from "react";
import { Layers, Box, LogIn } from "lucide-react";
import { Pin, IconBadge, IMG_DIR, pageNum } from "./shared";

const CHIPS = [
  { icon: Layers, en: "৪টা Level", bn: "কত বড় অংশ test করছি" },
  { icon: Box, en: "৩টা Box", bn: "ভেতরের code কতটুকু দেখছি" },
  { icon: LogIn, en: "একটাই Login", bn: "পুরোটা একটা feature দিয়ে" },
];

export function Slide01() {
  return (
    <div className="slide-split" style={{ position: "relative", overflow: "hidden" }}>
      <div className="slide-brand-logo reveal d1" style={{ position: "absolute", top: "60px", right: "100px", zIndex: 3 }}>
        <img src="/ph-logo-svg/Main-White.svg" alt="Programming Hero" style={{ height: "40px", width: "auto", display: "block", opacity: 0.95 }} />
      </div>

      <div className="split-left" style={{ position: "relative", zIndex: 2, maxWidth: "420px", flex: "none" }}>
        <div className="slide-eyebrow reveal d1">Module 01 · Video 05</div>
        <h1 className="slide-title reveal-left d2" style={{ fontSize: "104px", letterSpacing: "-3px", marginBottom: "16px" }}>
          Test <span className="hl">Level</span>
        </h1>
        <p className="body-text reveal-left d3" style={{ fontSize: "24px", marginBottom: "10px" }}>
          Testing Levels &amp; Box Approaches
        </p>
        <p className="bangla reveal-left d4" style={{ fontSize: "22px", color: "var(--cream-muted)", marginBottom: "26px" }}>
          কত বড় অংশ test করছি, আর ভেতর কতটুকু দেখছি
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
        <img src={`${IMG_DIR}/d05_s01_1.png`} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", display: "block" }} />
        <Pin x={25} y={15} on w={400} title="Unit test pass" sub="Developer বলল সব ঠিক" />
        <Pin x={75} y={15} on w={420} title="Login কাজ করছে না" sub="Browser-এ দেখা গেল" tone="card-red" />
      </div>
      <span className="page-num" style={{ zIndex: 2 }}>{pageNum(1)}</span>
    </div>
  );
}
