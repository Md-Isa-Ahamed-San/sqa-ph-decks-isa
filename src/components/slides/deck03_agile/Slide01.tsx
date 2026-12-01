"use client";

import React from "react";

export function Slide01() {
  return (
    <div className="slide-split" style={{ position: "relative", overflow: "hidden" }}>
      <img
        src="/slides/03_agile_scrum_qa_role_in_sprints/s01-mim-first-day.png"
        alt=""
        aria-hidden="true"
        style={{ position: "absolute", left: "220px", top: 0, width: "1920px", height: "1080px", zIndex: 0 }}
      />
      {/* Fade the artwork into the slide background behind the title column */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background: "linear-gradient(90deg, var(--bg-deep) 0%, var(--bg-deep) 300px, transparent 880px)",
        }}
      />

      <div className="slide-brand-logo reveal d1" style={{ position: "absolute", top: "60px", right: "100px", zIndex: 3 }}>
        <img src="/ph-logo-svg/Main-White.svg" alt="Programming Hero" style={{ height: "40px", width: "auto", display: "block", opacity: 0.95 }} />
      </div>

      <div className="split-left" style={{ position: "relative", zIndex: 2, maxWidth: "820px" }}>
        <div className="slide-eyebrow reveal d1">Module 01 · Video 03</div>
        <h1 className="slide-title reveal-left d2" style={{ fontSize: "104px", letterSpacing: "-3px", marginBottom: "24px" }}>
          Mim&apos;s First<br />
          <span className="hl">Sprint</span>
        </h1>
        <p className="body-text reveal-left d3" style={{ fontSize: "26px", maxWidth: "540px", marginBottom: "12px" }}>
          Agile &amp; Scrum: QA&apos;s role in modern sprints
        </p>
        <p className="bangla reveal-left d4" style={{ fontSize: "22px", color: "var(--cream-muted)", maxWidth: "540px", marginBottom: "28px" }}>
          একজন Junior QA-এর প্রথম দিন, আর একটা Login page
        </p>
        <div
          className="reveal d5"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            alignSelf: "flex-start",
            background: "var(--bg-card)",
            border: "1px solid rgba(var(--accent-rgb), 0.3)",
            borderRadius: "999px",
            padding: "10px 22px",
          }}
        >
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "20px", color: "var(--cream)" }}>Mim</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--green)" }}>Junior QA</span>
        </div>
      </div>
      <span className="page-num" style={{ zIndex: 2 }}>01 / 22</span>
    </div>
  );
}
