"use client";

import React from "react";

const WAYS = [
  { t: "Waterfall", en: "One blueprint, built start to finish", bn: "পুরো বাড়ির নকশা আগে, তারপর এক ধাপ শেষ করে পরের ধাপ", color: "card-blue" },
  { t: "V-Model", en: "Every building step has an inspection", bn: "প্রতিটা construction ধাপের সাথে একটা inspection", color: "card-green" },
  { t: "Iterative", en: "One room at a time, improve after feedback", bn: "একটা একটা ঘর বানাও, owner-কে দেখাও, ঠিক করো", color: "card-orange" },
];

export function Slide02() {
  return (
    <div className="slide-pad">
      <div className="slide-eyebrow reveal d1">Why Models?</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "8px" }}>
        Same <span className="hl">7 phases</span> — different ways to move through them
      </h2>
      <div className="bangla reveal d3" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>
        একটা বাড়ি বানানোর তিনটা উপায় ভাবো। Software-ও ঠিক এভাবেই বানানো হয়।
      </div>
      <div style={{ margin: "auto 0", display: "flex", gap: "32px" }}>
        {WAYS.map((w, i) => (
          <div key={w.t} className={`card ${w.color} reveal d${i + 4}`} style={{ flex: 1, padding: "40px 32px", display: "flex", flexDirection: "column", gap: "18px" }}>
            <div className="card-title" style={{ fontSize: "32px", marginBottom: 0 }}>{w.t}</div>
            <div style={{ fontSize: "24px", color: "var(--cream)", lineHeight: 1.4 }}>{w.en}</div>
            <div className="bangla" style={{ fontSize: "22px", lineHeight: 1.5 }}>{w.bn}</div>
          </div>
        ))}
      </div>
      <div className="bottom-bar"></div>
      <span className="page-num">02 / 09</span>
    </div>
  );
}
