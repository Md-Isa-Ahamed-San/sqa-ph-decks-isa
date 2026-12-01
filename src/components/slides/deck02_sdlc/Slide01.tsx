"use client";

import React from "react";

const CHIPS = [
  { n: "①", t: "SDLC & its 7 Phases", bn: "Software কীভাবে তৈরি হয়" },
  { n: "②", t: "Waterfall", bn: "সোজা লাইনে এগোনো" },
  { n: "③", t: "V-Model", bn: "প্রতিটা ধাপের সাথে একটা test" },
  { n: "④", t: "Iterative & Incremental", bn: "ছোট ছোট loop-এ বানানো" },
];

export function Slide01() {
  return (
    <div className="slide-split" style={{ position: "relative" }}>
      <div className="slide-brand-logo reveal d1" style={{ position: "absolute", top: "60px", right: "100px", zIndex: 10 }}>
        <img src="/ph-logo-svg/Main-White.svg" alt="Programming Hero" style={{ height: "40px", width: "auto", opacity: 0.95 }} />
      </div>
      <div className="split-left">
        <div className="slide-eyebrow reveal d1">Module 01 · Video 02</div>
        <h1 className="slide-title reveal-left d2" style={{ fontSize: "104px", letterSpacing: "-2px", lineHeight: 1.1, marginBottom: "24px" }}>
          SDLC <span className="hl">Models</span>
        </h1>
        <p className="body-text reveal-left d3" style={{ fontSize: "26px", maxWidth: "640px", lineHeight: 1.45, color: "var(--cream)" }}>
          How software is built: Waterfall, V-Model &amp; Iterative
        </p>
        <div className="bangla reveal d4" style={{ fontSize: "20px", color: "var(--cream-muted)", marginTop: "14px", lineHeight: 1.55 }}>
          Software কীভাবে তৈরি হয়, আর প্রতিটা model-এ QA কোথায় থাকে।
        </div>
      </div>
      <div className="split-right" style={{ justifyContent: "center", gap: "20px" }}>
        {CHIPS.map((c, i) => (
          <div key={c.t} className={`card card-green reveal d${i + 4}`} style={{ display: "flex", alignItems: "center", gap: "20px", padding: "22px 28px" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "28px", color: "var(--green)" }}>{c.n}</span>
            <div>
              <div className="card-title" style={{ marginBottom: "4px", fontSize: "24px" }}>{c.t}</div>
              <div className="bangla" style={{ fontSize: "18px", color: "var(--cream-muted)" }}>{c.bn}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="bottom-bar reveal d7"></div>
      <span className="page-num">01 / 09</span>
    </div>
  );
}
