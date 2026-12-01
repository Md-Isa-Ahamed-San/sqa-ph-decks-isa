"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";

const FINDINGS = [
  { t: "Empty email accepted", bn: "Required-field validation নেই" },
  { t: "Password shown as plain text", bn: "Password mask হয়নি" },
  { t: "“Forgot Password?” gives 404", bn: "Link ভাঙা" },
  { t: "“Error 0x0045” message", bn: "মানুষের বোঝার মতো message নেই" },
  { t: "Double-click creates 2 accounts", bn: "একই click-এ দুইবার submit" },
];

// marker positions (px) inside the 560x640 mock
const MARKERS = [
  { x: 515, y: 135 },
  { x: 515, y: 207 },
  { x: 215, y: 267 },
  { x: 205, y: 389 },
  { x: 515, y: 328 },
];

const field: React.CSSProperties = {
  height: 52, borderRadius: 10, border: "1px solid rgba(var(--accent-rgb), 0.3)",
  background: "var(--bg-card)", display: "flex", alignItems: "center", padding: "0 16px",
  fontSize: 20, color: "var(--cream-muted)",
};

export function Slide17() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;

  return (
    <>
      <style>{`
        .s17-pop { opacity: 0; transform: scale(.6); transition: opacity .4s var(--ease-out-expo), transform .4s var(--ease-out-expo); }
        .s17-pop.on { opacity: 1; transform: none; }
        .s17-card { opacity: 0; transform: translateX(30px); transition: opacity .5s var(--ease-out-expo), transform .5s var(--ease-out-expo); }
        .s17-card.on { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) { .s17-pop, .s17-card { transition: none; transform: none; } }
      `}</style>
      <div className="slide-pad">
        <div className="slide-eyebrow reveal d1">Walkthrough</div>
        <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "8px" }}>
          Find <span className="hl">5 things</span> that could go wrong
        </h2>

        <div style={{ margin: "auto 0", display: "flex", gap: "56px", alignItems: "center" }}>
          {/* Sign Up page mock */}
          <div style={{ position: "relative", width: 560, height: 640, flexShrink: 0, borderRadius: 18, border: "1px solid rgba(var(--accent-rgb), 0.25)", background: "var(--bg-card)", padding: "40px 44px", display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 32, color: "var(--cream)" }}>Create account</div>
            <div style={field}>Email</div>
            <div style={field}>Password: <span style={{ marginLeft: 10, color: "var(--cream)" }}>MyPass123</span></div>
            <div style={{ fontSize: 18, color: "var(--accent)", textDecoration: "underline" }}>Forgot Password?</div>
            <div style={{ height: 56, borderRadius: 12, background: "var(--accent)", color: "var(--accent-contrast-text)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 22 }}>Sign Up</div>
            <div style={{ fontSize: 18, color: "var(--red)", fontFamily: "var(--font-mono)" }}>Error 0x0045</div>

            {MARKERS.map((m, i) => (
              <div key={i} className={`s17-pop${on(i + 1) ? " on" : ""}`}
                style={{ position: "absolute", left: m.x - 20, top: m.y - 20, width: 40, height: 40, borderRadius: "50%", background: "var(--red)", color: "var(--cream)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 20 }}>
                {i + 1}
              </div>
            ))}
          </div>

          {/* Findings */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
            {FINDINGS.map((f, i) => (
              <div key={f.t} className={`card card-red s17-card${on(i + 1) ? " on" : ""}`} style={{ display: "flex", alignItems: "center", gap: 20, padding: "16px 24px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, color: "var(--red)" }}>{i + 1}</span>
                <div>
                  <div className="card-title" style={{ fontSize: 24, marginBottom: 2 }}>{f.t}</div>
                  <div className="bangla" style={{ fontSize: 20 }}>{f.bn}</div>
                </div>
              </div>
            ))}
            <div className={`bangla s17-card${on(5) ? " on" : ""}`} style={{ marginTop: 8, fontSize: 22, color: "var(--accent)", fontWeight: 600 }}>
              এটাই QA mindset — page দেখলেই মাথায় প্রশ্ন আসবে: কোথায় ভাঙতে পারে?
            </div>
          </div>
        </div>

        <div className="bottom-bar"></div>
        <span className="page-num">09 / 10</span>
      </div>
    </>
  );
}
