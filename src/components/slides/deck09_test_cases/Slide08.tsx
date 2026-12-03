"use client";

import React from "react";
import { ArrowRight, ArrowLeftRight, Crosshair } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn } from "./shared";

interface RtmRow {
  reqId: string;
  reqLabel: string;
  tsId: string;
  tcs: string[];
  accentVar: string;
  isImpactTarget?: boolean;
}

const ROWS: RtmRow[] = [
  {
    reqId: "REQ-REG-01",
    reqLabel: "New user signup + strong password",
    tsId: "TS-REG-01",
    tcs: ["TC-REG-01", "TC-REG-02", "TC-REG-03"],
    accentVar: "var(--blue)",
  },
  {
    reqId: "REQ-LOG-01",
    reqLabel: "Valid login & wrong password block",
    tsId: "TS-LOG-01",
    tcs: ["TC-LOG-01", "TC-LOG-02"],
    accentVar: "var(--accent)",
  },
  {
    reqId: "REQ-LOG-02",
    reqLabel: "Account locks after 5 failed attempts",
    tsId: "TS-LOG-02",
    tcs: ["TC-LOG-03"],
    accentVar: "var(--orange)",
    isImpactTarget: true,
  },
];

export function Slide08() {
  const on = useOn();
  const impactActive = on(3);

  return (
    <Frame
      n={8}
      eyebrow="Traceability · Coverage & Impact"
      title={
        <>
          Requirements Traceability Matrix (<span className="hl">RTM</span>)
        </>
      }
      bn="REQ ↔ TS ↔ TC link থাকলে ১ নজরে Coverage ও ২ সেকেন্ডে Impact"
    >
      {/* Special Form #3: Bidirectional Connector Mapping (REQ -> TS -> TC) */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
        {/* Column Headers */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 64px 0.62fr 64px 1.18fr",
            alignItems: "center",
            padding: "0 4px",
          }}
        >
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 800, color: "var(--accent)" }}>
            REQUIREMENT (REQ)
          </div>
          <div />
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 800, color: "var(--blue)", textAlign: "center" }}>
            SCENARIO (TS)
          </div>
          <div />
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 800, color: "var(--accent)" }}>
            TEST CASES (TC)
          </div>
        </div>

        {/* 3 Connected Mapping Rows */}
        {ROWS.map((r) => {
          const highlighted = impactActive && r.isImpactTarget;
          const dimmed = impactActive && !r.isImpactTarget;
          const strokeColor = highlighted ? "var(--orange)" : r.accentVar;

          return (
            <div
              key={r.reqId}
              style={{
                display: "grid",
                gridTemplateColumns: "1.1fr 64px 0.62fr 64px 1.18fr",
                alignItems: "center",
                opacity: !on(1) ? 0.25 : dimmed ? 0.45 : 1,
                transform: highlighted ? "scale(1.01)" : "none",
                transition: "opacity 0.35s var(--ease-out-expo), transform 0.35s var(--ease-out-expo)",
              }}
            >
              {/* REQ Card */}
              <div
                className="card"
                style={{
                  padding: "22px 24px",
                  minHeight: "136px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "8px",
                  border: highlighted ? "2px solid var(--orange)" : "1px solid var(--gray-line)",
                  background: highlighted ? "var(--orange-bg)" : "var(--bg-card)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "21px", fontWeight: 800, color: strokeColor }}>
                    {r.reqId}
                  </span>
                  {highlighted && (
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "14px",
                        fontWeight: 800,
                        padding: "3px 10px",
                        borderRadius: "999px",
                        background: "var(--bg-deep)",
                        color: "var(--orange)",
                        border: "1px solid var(--orange-border)",
                      }}
                    >
                      CHANGED!
                    </span>
                  )}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--cream)", lineHeight: 1.35 }}>
                  {r.reqLabel}
                </div>
              </div>

              {/* SVG Connector 1 (REQ <-> TS) */}
              <svg width="64" height="32" viewBox="0 0 64 32" aria-hidden="true">
                <line
                  x1="6"
                  y1="16"
                  x2="56"
                  y2="16"
                  stroke={strokeColor}
                  strokeWidth={highlighted ? "4" : "3"}
                  strokeDasharray={on(2) ? "none" : "6 5"}
                />
                <polyline points="49,9 58,16 49,23" fill="none" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                {on(2) && (
                  <polyline points="15,9 6,16 15,23" fill="none" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                )}
              </svg>

              {/* TS Pill Card */}
              <div
                className="card"
                style={{
                  padding: "20px 16px",
                  minHeight: "136px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: highlighted ? "2px solid var(--orange)" : "1px solid var(--gray-line)",
                  background: highlighted ? "var(--orange-bg)" : "var(--bg-card)",
                }}
              >
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "21px", fontWeight: 800, color: strokeColor }}>
                  {r.tsId}
                </span>
              </div>

              {/* SVG Connector 2 (TS <-> TC) */}
              <svg width="64" height="32" viewBox="0 0 64 32" aria-hidden="true">
                <line
                  x1="6"
                  y1="16"
                  x2="56"
                  y2="16"
                  stroke={strokeColor}
                  strokeWidth={highlighted ? "4" : "3"}
                  strokeDasharray={on(2) ? "none" : "6 5"}
                />
                <polyline points="49,9 58,16 49,23" fill="none" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                {on(2) && (
                  <polyline points="15,9 6,16 15,23" fill="none" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                )}
              </svg>

              {/* TC Chips */}
              <div
                className="card"
                style={{
                  padding: "20px 20px",
                  minHeight: "136px",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "12px",
                  border: highlighted ? "2px solid var(--orange)" : "1px solid var(--gray-line)",
                  background: highlighted ? "var(--orange-bg)" : "var(--bg-card)",
                }}
              >
                {r.tcs.map((tc) => (
                  <span
                    key={tc}
                    style={{
                      padding: "10px 16px",
                      borderRadius: "10px",
                      background: "var(--bg-deep)",
                      border: highlighted ? "1px solid var(--orange)" : "1px solid var(--gray-line)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "20px",
                      fontWeight: 800,
                      color: strokeColor,
                    }}
                  >
                    {tc}
                  </span>
                ))}
                {highlighted && (
                  <span className="bangla" style={{ fontSize: "19px", fontWeight: 700, color: "var(--orange)" }}>
                    ← শুধু এটাই Update!
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* Bottom 3-Step Traceability Modes */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "18px", marginTop: "6px" }}>
          <div className={stepCls(on(1), "card card-blue")} style={{ padding: "20px 22px", display: "flex", alignItems: "center", gap: "16px" }}>
            <IconBadge icon={ArrowRight} size="md" tone="blue" />
            <div>
              <div className="card-title" style={{ fontSize: "22px", color: "var(--blue)" }}>
                1. Forward (REQ → TC)
              </div>
              <div className="bangla" style={{ fontSize: "19px", color: "var(--cream-muted)", lineHeight: 1.4 }}>
                ৩/৩ Requirement covered — কিছু বাকি নেই
              </div>
            </div>
          </div>

          <div className={stepCls(on(2), "card card-purple")} style={{ padding: "20px 22px", display: "flex", alignItems: "center", gap: "16px" }}>
            <IconBadge icon={ArrowLeftRight} size="md" tone="accent" />
            <div>
              <div className="card-title" style={{ fontSize: "22px", color: "var(--accent)" }}>
                2. Backward (TC → REQ)
              </div>
              <div className="bangla" style={{ fontSize: "19px", color: "var(--cream-muted)", lineHeight: 1.4 }}>
                Zero orphan বা অকারণ Test Case
              </div>
            </div>
          </div>

          <div className={stepCls(on(3), "card card-orange")} style={{ padding: "20px 22px", display: "flex", alignItems: "center", gap: "16px" }}>
            <IconBadge icon={Crosshair} size="md" tone="orange" />
            <div>
              <div className="card-title" style={{ fontSize: "22px", color: "var(--orange)" }}>
                3. Bidirectional Impact
              </div>
              <div className="bangla" style={{ fontSize: "19px", color: "var(--cream-muted)", lineHeight: 1.4 }}>
                REQ-LOG-02 বদলালে ২ সেকেন্ডে TC-LOG-03!
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
