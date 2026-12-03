"use client";

import React from "react";
import { Flame, ShieldAlert, SlidersHorizontal, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface RiskQuadrant {
  step: number;
  code: string;
  label: string;
  order: string;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "red" | "orange" | "blue" | "purple";
  accentVar: string;
  examples: string;
  bn: string;
}

const QUADRANTS: RiskQuadrant[] = [
  {
    step: 1,
    code: "P0",
    label: "Critical",
    order: "RUN 1ST",
    icon: Flame,
    tone: "red",
    iconTone: "red",
    accentVar: "var(--red)",
    examples: "Valid Login (TC-LOG-01) · New Registration (TC-REG-01)",
    bn: "ভাঙলে কেউ app-এ ঢুকতেই পারবে না — সবার আগে চালাব",
  },
  {
    step: 2,
    code: "P1",
    label: "High",
    order: "RUN 2ND",
    icon: ShieldAlert,
    tone: "orange",
    iconTone: "orange",
    accentVar: "var(--orange)",
    examples: "Wrong Password · 5-Attempt Lockout · Duplicate Email",
    bn: "কম ঘটলেও ভাঙলে বড় security বা business ক্ষতি",
  },
  {
    step: 3,
    code: "P2",
    label: "Medium",
    order: "IF TIME",
    icon: SlidersHorizontal,
    tone: "blue",
    iconTone: "blue",
    accentVar: "var(--blue)",
    examples: "Weak Password (1234) Validation Message",
    bn: "দরকারি validation check, তবে core login আটকে দেয় না",
  },
  {
    step: 4,
    code: "P3",
    label: "Low",
    order: "RUN LAST",
    icon: Sparkles,
    tone: "purple",
    iconTone: "purple",
    accentVar: "var(--purple)",
    examples: "Placeholder Text · Minor Alignment Polish",
    bn: "ছোট UI polish — release-এর হাতে সময় থাকলে শেষে দেখা",
  },
];

export function Slide06() {
  const on = useOn();

  return (
    <Frame
      n={6}
      eyebrow="Risk-Based Execution · Interview Favorite"
      title={
        <>
          Priority ঠিক করা: <span className="hl">Impact × Likelihood</span>
        </>
      }
      bn="Release-এর আগে সময় কম থাকলে কোন Test Case আগে চালাব?"
    >
      {/* Special Form #2: 2x2 Risk Matrix with Labelled X/Y Axes */}
      <div style={{ display: "grid", gridTemplateColumns: "152px 1fr 1fr", gap: "16px", width: "100%", alignItems: "stretch" }}>
        {/* Top Axis Header Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "16px",
            fontWeight: 700,
            color: "var(--cream-dim)",
            textAlign: "center",
          }}
        >
          IMPACT ↓ / LIKELIHOOD →
        </div>
        <div
          style={{
            padding: "10px 18px",
            borderRadius: "10px",
            background: "var(--bg-card)",
            border: "1px solid var(--gray-line)",
            textAlign: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "18px",
            fontWeight: 800,
            color: "var(--accent)",
          }}
        >
          HIGH LIKELIHOOD (ঘটার chance বেশি)
        </div>
        <div
          style={{
            padding: "10px 18px",
            borderRadius: "10px",
            background: "var(--bg-card)",
            border: "1px solid var(--gray-line)",
            textAlign: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "18px",
            fontWeight: 800,
            color: "var(--cream-muted)",
          }}
        >
          LOW LIKELIHOOD (কম ঘটে)
        </div>

        {/* Row 1: HIGH BUSINESS IMPACT */}
        <div
          style={{
            padding: "18px 14px",
            borderRadius: "14px",
            background: "var(--red-bg)",
            border: "1px solid var(--red-border)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: "6px",
          }}
        >
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 800, color: "var(--red)" }}>
            HIGH IMPACT
          </span>
          <span className="bangla" style={{ fontSize: "18px", color: "var(--cream-muted)", lineHeight: 1.35 }}>
            বড় ক্ষতি
          </span>
        </div>

        {QUADRANTS.slice(0, 2).map((q) => (
          <div
            key={q.code}
            className={stepCls(on(q.step), `card card-${q.tone}`)}
            style={{
              padding: "24px 26px",
              minHeight: "228px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <IconBadge icon={q.icon} size="md" tone={q.iconTone} />
                <div className="card-title" style={{ fontSize: "28px", color: q.accentVar }}>
                  {q.code} · {q.label}
                </div>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "15px",
                  fontWeight: 800,
                  padding: "5px 12px",
                  borderRadius: "999px",
                  background: "var(--bg-deep)",
                  color: q.accentVar,
                  border: "1px solid var(--gray-line)",
                }}
              >
                {q.order}
              </span>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 600, color: "var(--cream)", lineHeight: 1.4 }}>
              {q.examples}
            </div>
            <div className="bangla" style={{ fontSize: "21px", color: "var(--cream-muted)", lineHeight: 1.45 }}>
              {q.bn}
            </div>
          </div>
        ))}

        {/* Row 2: LOW BUSINESS IMPACT */}
        <div
          style={{
            padding: "18px 14px",
            borderRadius: "14px",
            background: "var(--bg-card)",
            border: "1px solid var(--gray-line)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: "6px",
          }}
        >
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 800, color: "var(--blue)" }}>
            LOW IMPACT
          </span>
          <span className="bangla" style={{ fontSize: "18px", color: "var(--cream-muted)", lineHeight: 1.35 }}>
            কম ক্ষতি
          </span>
        </div>

        {QUADRANTS.slice(2, 4).map((q) => (
          <div
            key={q.code}
            className={stepCls(on(q.step), `card card-${q.tone}`)}
            style={{
              padding: "24px 26px",
              minHeight: "228px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <IconBadge icon={q.icon} size="md" tone={q.iconTone} />
                <div className="card-title" style={{ fontSize: "28px", color: q.accentVar }}>
                  {q.code} · {q.label}
                </div>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "15px",
                  fontWeight: 800,
                  padding: "5px 12px",
                  borderRadius: "999px",
                  background: "var(--bg-deep)",
                  color: q.accentVar,
                  border: "1px solid var(--gray-line)",
                }}
              >
                {q.order}
              </span>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 600, color: "var(--cream)", lineHeight: 1.4 }}>
              {q.examples}
            </div>
            <div className="bangla" style={{ fontSize: "21px", color: "var(--cream-muted)", lineHeight: 1.45 }}>
              {q.bn}
            </div>
          </div>
        ))}
      </div>

      <Chip on={on(4)} tone="purple">
        Interview Rule: সব Test Case-কে P0 বানিয়ে দিলে আসলে কোনো কিছুই আর P0 থাকে না!
      </Chip>
    </Frame>
  );
}
