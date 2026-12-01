"use client";

import React from "react";

export function Slide01() {
  return (
    <>
      <div className="slide-split" style={{ position: "relative", overflow: "hidden" }}>
        {/* Full-bleed hero illustration (QA engineer inspecting a UI) */}
        <img
          src="/slides/01_sqa_foundations_mindset_career/s01-hero.png"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "right center",
            zIndex: 0,
          }}
        />

        {/* Left scrim so the hero title stays fully legible over the artwork */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            background:
              "linear-gradient(90deg, rgba(14,9,32,0.96) 0%, rgba(14,9,32,0.82) 34%, rgba(14,9,32,0.15) 56%, rgba(14,9,32,0) 70%)",
          }}
        />

        {/* Top-Right Brand Logo */}
        <div
          className="slide-brand-logo reveal d1"
          style={{
            position: "absolute",
            top: "60px",
            right: "100px",
            display: "flex",
            alignItems: "center",
            zIndex: 3,
          }}
        >
          <img
            src="/ph-logo-svg/Main-White.svg"
            alt="Programming Hero"
            style={{
              height: "40px",
              width: "auto",
              display: "block",
              opacity: 0.95,
              filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.4))",
            }}
          />
        </div>

        {/* Left hero column (protected 120px title) */}
        <div className="split-left" style={{ position: "relative", zIndex: 2, maxWidth: "860px" }}>
          <div className="slide-eyebrow reveal d1">Module 01 · Video 01</div>
          <h1
            className="slide-title reveal-left d2"
            style={{ fontSize: "120px", letterSpacing: "-3px", marginBottom: "24px" }}
          >
            Start Your<br />
            <span className="hl">QA Career</span>
          </h1>
          <p className="body-text reveal-left d3" style={{ fontSize: "26px", maxWidth: "600px", marginBottom: "28px" }}>
            What QA is, how a QA thinks, and what a Junior QA does
          </p>

          {/* Compact agenda chips (moved to left so they don't cover the artwork) */}
          <div className="reveal d4" style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "440px" }}>
            {[
              { n: "①", t: "QA vs QC vs Testing" },
              { n: "②", t: "QA Mindset" },
              { n: "③", t: "Career Path" },
              { n: "④", t: "A Junior QA's Day" },
            ].map((item) => (
              <div
                key={item.t}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  background: "rgba(26,19,53,0.72)",
                  border: "1px solid rgba(var(--accent-rgb), 0.25)",
                  borderRadius: "12px",
                  padding: "14px 20px",
                  backdropFilter: "blur(4px)",
                }}
              >
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "24px", color: "var(--green)" }}>
                  {item.n}
                </span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "20px", color: "var(--cream)" }}>
                  {item.t}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bottom-bar reveal d7" style={{ zIndex: 2 }}></div>
        <span className="page-num" style={{ zIndex: 2 }}>01 / 10</span>
      </div>
    </>
  );
}
