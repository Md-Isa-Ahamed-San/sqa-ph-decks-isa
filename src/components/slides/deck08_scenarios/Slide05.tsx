"use client";

import React from "react";
import { LayoutGrid, Highlighter, FilePenLine, Link2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface LaneStep {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "accent" | "blue" | "orange" | "purple";
  title: string;
  bn: string;
  mono: string;
}

const STEPS: LaneStep[] = [
  {
    step: 1,
    icon: LayoutGrid,
    tone: "purple",
    iconTone: "accent",
    title: "Split Sub-Areas",
    bn: "পুরো Checkout-কে ছোট ছোট অংশে ভাগ করো",
    mono: "Cart · Coupon · Shipping · Payment",
  },
  {
    step: 2,
    icon: Highlighter,
    tone: "blue",
    iconTone: "blue",
    title: "Mark Rules",
    bn: "প্রতিটা requirement-এ action ও business rule দাগ দাও",
    mono: "10% discount · required fields · clear cart",
  },
  {
    step: 3,
    icon: FilePenLine,
    tone: "orange",
    iconTone: "orange",
    title: "Write Scenarios",
    bn: "প্রতিটা rule থেকে ১টা Happy + ১টা Negative লেখো",
    mono: "Verify valid ... / Verify invalid ...",
  },
  {
    step: 4,
    icon: Link2,
    tone: "green",
    iconTone: "purple",
    title: "Tag Req ID",
    bn: "পাশে source Req ID জুড়ে দাও যাতে কিছু বাদ না পড়ে",
    mono: "REQ-01 · REQ-02 · REQ-03 · REQ-04",
  },
];

function DrawnArrow({ on }: { on: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
      <svg width="42" height="36" viewBox="0 0 42 36" aria-hidden="true">
        <line
          x1="2"
          y1="18"
          x2="32"
          y2="18"
          stroke="var(--accent)"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{
            strokeDasharray: 40,
            strokeDashoffset: on ? 0 : 40,
            opacity: on ? 1 : 0.2,
            transition: "stroke-dashoffset 0.5s var(--ease-out-expo), opacity 0.4s var(--ease-out-expo)",
          }}
        />
        <polyline
          points="25,10 34,18 25,26"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ opacity: on ? 1 : 0.2, transition: "opacity 0.4s var(--ease-out-expo)" }}
        />
      </svg>
    </div>
  );
}

export function Slide05() {
  const on = useOn();

  return (
    <Frame
      n={5}
      eyebrow="Repeatable QA Process"
      title={
        <>
          Requirement থেকে Scenario বের করার <span className="hl">৪ ধাপ</span>
        </>
      }
      bn="Guess না করে systematic উপায়ে সব path ধরা"
    >
      {/* Special Form #2: Sequential ProcessLane of 4 cards + drawn SVG arrows */}
      <div style={{ display: "flex", alignItems: "stretch", gap: "6px", width: "100%" }}>
        {STEPS.map((s, idx) => (
          <React.Fragment key={s.title}>
            {idx > 0 && <DrawnArrow on={on(s.step)} />}
            <div
              className={stepCls(on(s.step), `card card-${s.tone}`)}
              style={{
                flex: 1,
                minWidth: 0,
                minHeight: "515px",
                padding: "32px 26px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
                  <IconBadge icon={s.icon} size="lg" tone={s.iconTone} />
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "16px",
                      fontWeight: 700,
                      padding: "6px 14px",
                      borderRadius: "999px",
                      background: "var(--bg-deep)",
                      color: "var(--cream-muted)",
                      border: "1px solid var(--gray-line)",
                    }}
                  >
                    STEP {s.step}
                  </span>
                </div>

                <div className="card-title" style={{ fontSize: "30px", lineHeight: 1.25, marginBottom: "18px" }}>
                  {s.title}
                </div>
                <div className="bangla" style={{ fontSize: "24px", color: "var(--cream)", lineHeight: 1.5 }}>
                  {s.bn}
                </div>
              </div>

              <div
                style={{
                  marginTop: "20px",
                  padding: "16px 18px",
                  borderRadius: "12px",
                  background: "var(--bg-deep)",
                  border: "1px solid var(--gray-line)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "19px",
                  color: "var(--accent)",
                  lineHeight: 1.45,
                }}
              >
                {s.mono}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>

      <Chip on={on(4)} tone="blue">
        এলোমেলো guess না — এই ৪ ধাপ follow করলে প্রতিটা requirement থেকে clean Scenario বের হবে।
      </Chip>
    </Frame>
  );
}
