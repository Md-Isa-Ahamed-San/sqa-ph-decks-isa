"use client";

import React from "react";
import { Filter, Database, PlusCircle, ClipboardCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface GateStep {
  step: number;
  badge: string;
  title: string;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "red" | "blue" | "orange" | "accent";
  accentVar: string;
  action: string;
  bn: string;
}

const GATES: GateStep[] = [
  {
    step: 1,
    badge: "GATE 01",
    title: "Align with AC",
    icon: Filter,
    tone: "red",
    iconTone: "red",
    accentVar: "var(--red)",
    action: "Delete Phantom UI & Wrong Rules",
    bn: "প্রতিটা case AC-র সাথে মেলান; hallucination থাকলে সাথে সাথে বাদ দিন",
  },
  {
    step: 2,
    badge: "GATE 02",
    title: "Fix Data & Oracles",
    icon: Database,
    tone: "blue",
    iconTone: "blue",
    accentVar: "var(--blue)",
    action: "rahim@test.com / Pass@123",
    bn: "Generic text সরিয়ে real dummy data আর exact error message বসান",
  },
  {
    step: 3,
    badge: "GATE 03",
    title: "Add BVA & Gaps",
    icon: PlusCircle,
    tone: "orange",
    iconTone: "orange",
    accentVar: "var(--orange)",
    action: "Deduplicate + 4th Attempt + Lock",
    bn: "Duplicate বাদ, mixed invalid আলাদা, আর missing BVA edge যোগ করুন",
  },
  {
    step: 4,
    badge: "GATE 04",
    title: "Standardize & Trace",
    icon: ClipboardCheck,
    tone: "green",
    iconTone: "accent",
    accentVar: "var(--accent)",
    action: "TC ID · Priority · AC Tag",
    bn: "TC-LOG-01..06 ID, Priority আর AC tag বসিয়ে suite finalize করুন",
  },
];

export function Slide07() {
  const on = useOn();

  return (
    <Frame
      n={7}
      eyebrow="Human-in-the-Loop (HITL) Governance"
      title={
        <>
          The 4-Step <span className="hl">HITL Verification Gate</span>
        </>
      }
      bn="Tariq-এর মতো AI Draft থেকে Production-Ready Suite বানানোর ৪ ধাপ"
    >
      {/* Special Form #2: 4-Step Horizontal HITL Verification Gate Lane */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 40px 1fr 40px 1fr 40px 1fr",
          alignItems: "center",
          width: "100%",
        }}
      >
        {GATES.map((g, idx) => (
          <React.Fragment key={g.badge}>
            <div
              className={stepCls(on(g.step), `card card-${g.tone}`)}
              style={{
                minHeight: "538px",
                padding: "34px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "18px",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "22px" }}>
                  <IconBadge icon={g.icon} size="lg" tone={g.iconTone} />
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "16px",
                      fontWeight: 800,
                      padding: "6px 14px",
                      borderRadius: "999px",
                      background: "var(--bg-deep)",
                      color: g.accentVar,
                      border: "1px solid var(--gray-line)",
                    }}
                  >
                    {g.badge}
                  </span>
                </div>

                <div className="card-title" style={{ fontSize: "28px", color: g.accentVar, marginBottom: "18px" }}>
                  {g.title}
                </div>

                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "19px",
                    fontWeight: 700,
                    color: "var(--cream)",
                    background: "var(--bg-deep)",
                    border: "1px solid var(--gray-line)",
                    borderRadius: "12px",
                    padding: "16px 14px",
                    lineHeight: 1.4,
                    marginBottom: "18px",
                  }}
                >
                  {g.action}
                </div>
              </div>

              <div className="bangla" style={{ fontSize: "22px", color: "var(--cream-muted)", lineHeight: 1.55 }}>
                {g.bn}
              </div>
            </div>

            {idx < GATES.length - 1 && (
              <div style={{ display: "flex", justifyContent: "center", opacity: on(g.step + 1) ? 1 : 0.25, transition: "opacity 0.35s ease" }}>
                <svg width="34" height="24" viewBox="0 0 34 24" aria-hidden="true">
                  <path
                    d="M2 12 H28 M21 5 L29 12 L21 19"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <Chip on={on(4)} tone="purple">
        AI draft কখনোই সরাসরি execute করবেন না—এই ৪টা Gate পার হলেই suite sign-off হবে।
      </Chip>
    </Frame>
  );
}
