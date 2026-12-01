"use client";

import React from "react";

export function Slide02() {
  return (
    <>
      <div className="slide-split" style={{ position: "relative", overflow: "hidden" }}>
        {/* Full-bleed Mars disaster illustration (craft top-left, Mars bottom-right) */}
        <img
          src="/slides/01_sqa_foundations_mindset_career/s02-mars.jpg"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            zIndex: 0,
          }}
        />

        {/* Scrim: darken left/centre where the text sits, keep craft + Mars visible */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            background:
              "linear-gradient(90deg, rgba(14,9,32,0.92) 0%, rgba(14,9,32,0.74) 40%, rgba(14,9,32,0.1) 64%, rgba(14,9,32,0) 78%)",
          }}
        />

        {/* Story text, vertically centred in the dark left zone (below the craft) */}
        <div className="split-left" style={{ position: "relative", zIndex: 2, maxWidth: "840px" }}>
          <div className="slide-eyebrow reveal d1">True Story</div>
          <h2 className="slide-title reveal-left d2">
            One unit mix-up<br />
            <span className="hl-red">destroyed</span> a Mars mission
          </h2>

          <div style={{ marginTop: "24px" }}>
            <div
              className="reveal d3"
              style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "96px", color: "var(--red)", letterSpacing: "-3px", lineHeight: 1 }}
            >
              $327M
            </div>
            <div
              className="reveal d3"
              style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)", marginTop: "6px" }}
            >
              Mars Climate Orbiter · 1999
            </div>
          </div>

          {/* Unit mismatch chips */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "30px" }} className="reveal d4">
            <div
              style={{
                background: "rgba(26,19,53,0.75)",
                border: "1px solid var(--gray-line)",
                borderRadius: "10px",
                padding: "14px 22px",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "20px",
                color: "var(--cream)",
                backdropFilter: "blur(4px)",
              }}
            >
              Pound-force seconds
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "36px", color: "var(--red)" }}>≠</div>
            <div
              style={{
                background: "rgba(26,19,53,0.75)",
                border: "1px solid var(--gray-line)",
                borderRadius: "10px",
                padding: "14px 22px",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "20px",
                color: "var(--cream)",
                backdropFilter: "blur(4px)",
              }}
            >
              Newton-seconds
            </div>
          </div>

          <div className="bangla reveal d5" style={{ marginTop: "22px", fontSize: "22px", color: "var(--cream)" }}>
            ছোট ভুল, বিশাল ক্ষতি — ঠিক এখানেই QA দরকার
          </div>
        </div>

        <div className="bottom-bar" style={{ zIndex: 2 }}></div>
        <span className="page-num" style={{ zIndex: 2 }}>02 / 10</span>
      </div>
    </>
  );
}
