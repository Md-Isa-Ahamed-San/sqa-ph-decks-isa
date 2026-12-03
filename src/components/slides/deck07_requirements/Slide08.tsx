"use client";

import React from "react";
import { FileCode2, AlertCircle } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn } from "./shared";

interface AcGapRow {
  step: number;
  acLabel: string;
  acText: string;
  vaguePart: string;
  gapTitle: string;
  gapBn: string;
}

const ROWS: AcGapRow[] = [
  {
    step: 1,
    acLabel: "Draft AC 1",
    acText: "Valid email and password logs the user into the Dashboard.",
    vaguePart: "Missing inputs",
    gapTitle: "Empty / Uppercase বলা নেই",
    gapBn: "Field ফাঁকা বা RAHIM@TEST.COM দিলে কী হবে?",
  },
  {
    step: 2,
    acLabel: "Draft AC 2",
    acText: "Wrong password shows an error message.",
    vaguePart: '"an error message"',
    gapTitle: "Exact text বলা নেই!",
    gapBn: "কোন message দেখাবে? Email ভুল হলেও কি একই?",
  },
  {
    step: 3,
    acLabel: "Draft AC 3",
    acText: "Too many failed tries locks the account.",
    vaguePart: '"Too many" & "locks"',
    gapTitle: "সংখ্যা ও Unlock বলা নেই!",
    gapBn: "কতবার ভুল? কতক্ষণ lock? Unlock কীভাবে?",
  },
];

export function Slide08() {
  const on = useOn();

  return (
    <Frame
      n={8}
      eyebrow="Walkthrough · Part 1"
      title={
        <>
          Sample Story <span className="hl">US-101</span>-এ কোথায় Gap?
        </>
      }
      bn="PO-র দেওয়া ৩টা Draft AC পড়ে vague জায়গাগুলো ধরি"
    >
      {/* Special Form #3: Annotated Jira Ticket Card mapped to 3 Gap Callouts */}
      <div style={{ display: "flex", flexDirection: "column", gap: "18px", width: "100%" }}>
        {/* Ticket Header */}
        <div
          className="card reveal d3"
          style={{
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            gap: "20px",
            border: "1px solid rgba(var(--accent-rgb), 0.45)",
          }}
        >
          <IconBadge icon={FileCode2} size="lg" tone="accent" />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "20px",
              fontWeight: 700,
              padding: "6px 16px",
              borderRadius: "10px",
              background: "var(--purple-bg)",
              color: "var(--accent)",
              border: "1px solid var(--purple-border)",
              whiteSpace: "nowrap",
            }}
          >
            US-101
          </span>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "23px", color: "var(--cream)", lineHeight: 1.4 }}>
            &ldquo;As a registered user, I want to log in with my email and password, so that I can access my account safely.&rdquo;
          </div>
        </div>

        {/* 3 Mapped Rows: Draft AC -> Connector SVG -> Gap Callout */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {ROWS.map((r) => {
            const active = on(r.step);
            return (
              <div
                key={r.acLabel}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.12fr 74px 0.88fr",
                  alignItems: "center",
                }}
              >
                {/* Left: Draft AC line inside ticket */}
                <div
                  className="card"
                  style={{
                    padding: "24px 28px",
                    minHeight: "160px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: "10px",
                    border: active ? "1px solid var(--orange-border)" : "1px solid var(--gray-line)",
                    background: active ? "var(--bg-card-2)" : "var(--bg-card)",
                    transition: "border-color 0.35s var(--ease-out-expo), background 0.35s var(--ease-out-expo)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 700, color: "var(--blue)" }}>
                      {r.acLabel}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "16px",
                        fontWeight: 700,
                        padding: "5px 14px",
                        borderRadius: "8px",
                        background: active ? "var(--orange-bg)" : "var(--bg-deep)",
                        color: active ? "var(--orange)" : "var(--cream-muted)",
                        border: active ? "1px solid var(--orange-border)" : "1px solid var(--gray-line)",
                      }}
                    >
                      {r.vaguePart}
                    </span>
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "22px", color: "var(--cream)", lineHeight: 1.45 }}>
                    {r.acText}
                  </div>
                </div>

                {/* Center: SVG Mapping Connector */}
                <svg width="74" height="32" viewBox="0 0 74 32" aria-hidden="true">
                  <line
                    x1="6"
                    y1="16"
                    x2="62"
                    y2="16"
                    stroke="var(--red)"
                    strokeWidth="3.5"
                    strokeDasharray="6 6"
                    style={{ opacity: active ? 1 : 0.15, transition: "opacity 0.4s var(--ease-out-expo)" }}
                  />
                  <circle
                    cx="64"
                    cy="16"
                    r="6"
                    fill="var(--red)"
                    style={{ opacity: active ? 1 : 0.15, transition: "opacity 0.4s var(--ease-out-expo)" }}
                  />
                </svg>

                {/* Right: Gap Callout */}
                <div
                  className={stepCls(active, "card card-red")}
                  style={{
                    padding: "24px 26px",
                    minHeight: "160px",
                    display: "flex",
                    alignItems: "center",
                    gap: "18px",
                  }}
                >
                  <IconBadge icon={AlertCircle} size="lg" tone="red" />
                  <div>
                    <div className="bangla" style={{ fontSize: "26px", fontWeight: 700, color: "var(--cream)", marginBottom: "6px" }}>
                      {r.gapTitle}
                    </div>
                    <div className="bangla" style={{ fontSize: "22px", color: "var(--cream-muted)", lineHeight: 1.45 }}>
                      {r.gapBn}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}
