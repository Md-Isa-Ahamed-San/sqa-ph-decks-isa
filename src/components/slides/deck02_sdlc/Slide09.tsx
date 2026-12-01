"use client";

import React from "react";
import { RefreshCw, ArrowDownToLine, CheckCheck, Repeat } from "lucide-react";
import { Icon } from "~/components/ui/Icon";

const CARDS = [
  { icon: RefreshCw, t: "SDLC", en: "Same 7 phases in every model", bn: "সব model-এ phase একই" },
  { icon: ArrowDownToLine, t: "Waterfall", en: "Straight line, QA enters late", bn: "সোজা লাইন, QA আসে শেষে" },
  { icon: CheckCheck, t: "V-Model", en: "Every build step pairs with a test", bn: "প্রতি ধাপের সাথে একটা test" },
  { icon: Repeat, t: "Iterative", en: "Small loops, QA in every loop", bn: "ছোট loop, প্রতিবার test" },
];

export function Slide09() {
  return (
    <div className="slide-pad">
      <div className="slide-eyebrow reveal d1">Recap</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "16px" }}>
        Pick the model, <span className="hl">find QA&apos;s place</span>
      </h2>
      <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", gap: "40px" }}>
        <div style={{ display: "flex", gap: "24px" }}>
          {CARDS.map((c, i) => (
            <div key={c.t} className={`card card-green reveal d${i + 3}`} style={{ flex: 1, padding: "32px 28px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <Icon icon={c.icon} size="xl" tone="accent" />
              <div className="card-title" style={{ fontSize: "28px", marginBottom: 0 }}>{c.t}</div>
              <div style={{ fontSize: "22px", color: "var(--cream)", lineHeight: 1.4 }}>{c.en}</div>
              <div className="bangla" style={{ fontSize: "20px" }}>{c.bn}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="bottom-bar"></div>
      <span className="page-num">09 / 09</span>
    </div>
  );
}
