"use client";

import React from "react";
import { Tag, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface CaseBranch {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "accent" | "red" | "orange";
  strokeVar: string;
  yTarget: number;
  id: string;
  badge: string;
  input: string;
  resultBn: string;
}

const BRANCHES: CaseBranch[] = [
  {
    step: 1,
    icon: CheckCircle2,
    tone: "green",
    iconTone: "accent",
    strokeVar: "var(--accent)",
    yTarget: 98,
    id: "TC-01",
    badge: "Positive",
    input: "Wireless Mouse (৳1,200) + SAVE10",
    resultBn: "১০% discount হয়ে Total হবে ১,০৮০ টাকা",
  },
  {
    step: 2,
    icon: XCircle,
    tone: "red",
    iconTone: "red",
    strokeVar: "var(--red)",
    yTarget: 310,
    id: "TC-02",
    badge: "Negative",
    input: "Coupon: EXPIRED50 → Apply",
    resultBn: "Error দেখাবে · Total ১,২০০ টাকাই থাকবে",
  },
  {
    step: 3,
    icon: AlertCircle,
    tone: "orange",
    iconTone: "orange",
    strokeVar: "var(--orange)",
    yTarget: 522,
    id: "TC-03",
    badge: "Negative",
    input: 'Coupon: "" (Empty Box) → Apply',
    resultBn: "Validation message দেখাবে · কোনো crash না",
  },
];

export function Slide04() {
  const on = useOn();

  return (
    <Frame
      n={4}
      eyebrow="1-to-Many Relationship"
      title={
        <>
          ১টা Scenario → <span className="hl">অনেক Test Case</span>
        </>
      }
      bn="1-to-Many সম্পর্কটা Checkout Coupon দিয়ে দেখি"
    >
      <style>{`
        .sc-branch-path {
          stroke-dasharray: 420;
          stroke-dashoffset: 420;
          transition: stroke-dashoffset 0.7s var(--ease-out-expo), opacity 0.4s var(--ease-out-expo);
          opacity: 0.18;
        }
        .sc-branch-path.sc-drawn {
          stroke-dashoffset: 0;
          opacity: 1;
        }
        @media (prefers-reduced-motion: reduce) {
          .sc-branch-path { transition: none; }
        }
      `}</style>

      {/* Special Form #1: Tree / Branching Diagram (1 Scenario -> 3 Test Cases) */}
      <div style={{ display: "flex", alignItems: "center", width: "100%", height: "620px" }}>
        {/* Root Card: 1 Test Scenario */}
        <div
          className="card card-purple reveal d3"
          style={{
            width: "460px",
            flexShrink: 0,
            padding: "40px 34px",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            border: "1px solid rgba(var(--accent-rgb), 0.55)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <IconBadge icon={Tag} size="xl" tone="accent" />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "18px",
                fontWeight: 700,
                padding: "6px 14px",
                borderRadius: "999px",
                background: "var(--bg-deep)",
                color: "var(--accent)",
                border: "1px solid rgba(var(--accent-rgb), 0.35)",
              }}
            >
              1-to-Many
            </span>
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--blue)", fontWeight: 700 }}>
            1 TEST SCENARIO
          </div>
          <div className="card-title" style={{ fontSize: "30px", lineHeight: 1.3 }}>
            &ldquo;Verify discount coupon on Checkout&rdquo;
          </div>
          <div className="bangla" style={{ fontSize: "22px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
            একটাই high-level Scenario — কিন্তু এর ভেতর থেকে আলাদা আলাদা Test Case বের হয়
          </div>
        </div>

        {/* SVG Branching Curves */}
        <svg
          width="190"
          height="620"
          viewBox="0 0 190 620"
          aria-hidden="true"
          style={{ flexShrink: 0, overflow: "visible" }}
        >
          {BRANCHES.map((b) => {
            const active = on(b.step);
            const d = `M 0 310 C 95 310, 95 ${b.yTarget}, 190 ${b.yTarget}`;
            return (
              <g key={b.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={b.strokeVar}
                  strokeWidth="4"
                  strokeLinecap="round"
                  className={`sc-branch-path${active ? " sc-drawn" : ""}`}
                />
                <circle
                  cx="190"
                  cy={b.yTarget}
                  r="7"
                  fill={b.strokeVar}
                  style={{ opacity: active ? 1 : 0.2, transition: "opacity 0.4s var(--ease-out-expo)" }}
                />
              </g>
            );
          })}
          <circle cx="0" cy="310" r="8" fill="var(--accent)" />
        </svg>

        {/* 3 Stacked Test Case Cards */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "620px" }}>
          {BRANCHES.map((b) => (
            <div
              key={b.id}
              className={stepCls(on(b.step), `card card-${b.tone}`)}
              style={{
                height: "194px",
                padding: "24px 28px",
                display: "flex",
                alignItems: "center",
                gap: "22px",
              }}
            >
              <IconBadge icon={b.icon} size="lg" tone={b.iconTone} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontWeight: 800, fontSize: "26px", color: b.strokeVar }}>
                    {b.id}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "16px",
                      fontWeight: 700,
                      padding: "4px 12px",
                      borderRadius: "8px",
                      background: "var(--bg-deep)",
                      color: b.strokeVar,
                      border: "1px solid var(--gray-line)",
                    }}
                  >
                    {b.badge}
                  </span>
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "22px", fontWeight: 700, color: "var(--cream)", marginBottom: "6px" }}>
                  {b.input}
                </div>
                <div className="bangla" style={{ fontSize: "23px", color: "var(--cream-muted)", lineHeight: 1.4 }}>
                  {b.resultBn}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}
