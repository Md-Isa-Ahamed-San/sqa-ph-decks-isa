"use client";

import React from "react";
import { Chip, Frame, stepCls, useOn } from "./shared";

interface RuleCol {
  id: string;
  tc: string;
  c1: string;
  c2: string;
  c3: string;
  discount: string;
  step: number;
  tone: "accent" | "blue" | "orange";
  dontCare?: boolean;
}

const RULES: RuleCol[] = [
  { id: "R1", tc: "TC-DT-01", c1: "Y", c2: "Y", c3: "Y", discount: "20%", step: 1, tone: "accent" },
  { id: "R2", tc: "TC-DT-02", c1: "Y", c2: "Y", c3: "N", discount: "15%", step: 1, tone: "accent" },
  { id: "R3", tc: "TC-DT-03", c1: "-", c2: "N", c3: "Y", discount: "10%", step: 2, tone: "orange", dontCare: true },
  { id: "R4", tc: "TC-DT-04", c1: "N", c2: "Y", c3: "Y", discount: "10%", step: 2, tone: "blue" },
  { id: "R5", tc: "TC-DT-05", c1: "N", c2: "Y", c3: "N", discount: "0%", step: 3, tone: "blue" },
  { id: "R6", tc: "TC-DT-06", c1: "-", c2: "N", c3: "N", discount: "0%", step: 3, tone: "orange", dontCare: true },
];

const CONDITION_LABELS = [
  "C1: Is Member?",
  "C2: Cart >= 1000 BDT?",
  "C3: Valid Coupon?",
];

export function Slide07() {
  const on = useOn();

  return (
    <Frame
      n={7}
      eyebrow="Walkthrough 01 · rahim@test.com Checkout"
      title={
        <>
          Discount Logic <span className="hl">Decision Table</span>
        </>
      }
      bn="৮টা raw combination থেকে collapse করে মাত্র ৬টা clean Test Case"
    >
      <div
        className="card"
        style={{
          padding: "24px 28px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {/* Header Row */}
        <div style={{ display: "grid", gridTemplateColumns: "290px repeat(6, 1fr)", gap: "12px", alignItems: "center", paddingBottom: "8px", borderBottom: "1px solid var(--gray-line)" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 800, color: "var(--cream-muted)" }}>
            CONDITIONS / RULES
          </div>
          {RULES.map((r) => (
            <div
              key={r.id}
              className={stepCls(on(r.step), "")}
              style={{
                textAlign: "center",
                padding: "8px 6px",
                borderRadius: "10px",
                background: r.dontCare ? "var(--orange-bg)" : "var(--purple-bg)",
                border: `1px solid ${r.dontCare ? "var(--orange-border)" : "var(--purple-border)"}`,
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 800, color: r.dontCare ? "var(--orange)" : "var(--accent)" }}>
                {r.id}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "15px", color: "var(--cream-muted)" }}>
                {r.tc}
              </div>
            </div>
          ))}
        </div>

        {/* Condition Rows */}
        {CONDITION_LABELS.map((label, rowIdx) => (
          <div key={label} style={{ display: "grid", gridTemplateColumns: "290px repeat(6, 1fr)", gap: "12px", alignItems: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 700, color: "var(--cream)" }}>
              {label}
            </div>
            {RULES.map((r) => {
              const val = rowIdx === 0 ? r.c1 : rowIdx === 1 ? r.c2 : r.c3;
              const isDash = val === "-";
              return (
                <div
                  key={`${r.id}-${rowIdx}`}
                  className={stepCls(on(r.step), "")}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "24px",
                    fontWeight: 800,
                    textAlign: "center",
                    padding: "12px 0",
                    borderRadius: "10px",
                    background: isDash ? "var(--orange-bg)" : "var(--bg-deep)",
                    color: isDash ? "var(--orange)" : val === "Y" ? "var(--accent)" : "var(--red)",
                    border: `1px solid ${isDash ? "var(--orange-border)" : "var(--gray-line)"}`,
                  }}
                >
                  {val}
                </div>
              );
            })}
          </div>
        ))}

        {/* Action Row */}
        <div style={{ display: "grid", gridTemplateColumns: "290px repeat(6, 1fr)", gap: "12px", alignItems: "center", paddingTop: "8px", borderTop: "1px solid var(--gray-line)" }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 800, color: "var(--blue)" }}>
            Action: Discount
          </div>
          {RULES.map((r) => (
            <div
              key={`${r.id}-act`}
              className={stepCls(on(r.step), "")}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "24px",
                fontWeight: 800,
                textAlign: "center",
                padding: "14px 0",
                borderRadius: "10px",
                background: r.discount === "0%" ? "var(--bg-deep)" : "var(--blue-bg)",
                color: r.discount === "0%" ? "var(--cream-muted)" : "var(--blue)",
                border: `1px solid ${r.discount === "0%" ? "var(--gray-line)" : "var(--blue-border)"}`,
              }}
            >
              {r.discount}
            </div>
          ))}
        </div>
      </div>

      <Chip on={on(3)} tone="orange">
        খেয়াল করুন: <strong>TC-DT-03</strong> ও <strong>TC-DT-06</strong>-এ Member = <strong>-</strong> (Don&apos;t-Care) — তাই 2<sup>3</sup> = 8 থেকে কমে মাত্র <strong>6টা clean Test Case!</strong>
      </Chip>
    </Frame>
  );
}
