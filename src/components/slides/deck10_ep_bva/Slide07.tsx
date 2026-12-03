"use client";

import React from "react";
import { ShieldAlert, Scale, Ban } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface TrapItem {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "red" | "orange" | "blue";
  accentVar: string;
  title: string;
  tag: string;
  example: string;
  bn: string;
}

const TRAPS: TrapItem[] = [
  {
    step: 1,
    icon: ShieldAlert,
    tone: "red",
    iconTone: "red",
    accentVar: "var(--red)",
    title: "1. Invalid Isolation",
    tag: "NO ERROR MASKING",
    example: "Age 17 + Pass@12 (7 chars) এক টেস্টে না!",
    bn: "Valid মেশানো যায়, কিন্তু Invalid সবসময় আলাদা Test Case-এ দাও — নাহলে ১টা error আরেকটা bug ঢেকে দেবে!",
  },
  {
    step: 2,
    icon: Scale,
    tone: "orange",
    iconTone: "orange",
    accentVar: "var(--orange)",
    title: "2. Step Size / Precision",
    tag: "WHOLE VS DECIMAL",
    example: "Whole: 99 / 100 · Paisa: 99.99 / 100.00 & 5000.01",
    bn: "2-decimal paisa allowed হলে 100-এর ঠিক আগের neighbor 99 না — 99.99!",
  },
  {
    step: 3,
    icon: Ban,
    tone: "blue",
    iconTone: "blue",
    accentVar: "var(--blue)",
    title: "3. Extra Invalid Classes",
    tag: "OUTSIDE RANGE",
    example: `Empty "" · "abc" · 0 / -100 · "        " (8 spaces)`,
    bn: "Numeric range-এর বাইরেও blank, text, 0/negative আর space-only আলাদা invalid class হিসেবে check করো।",
  },
];

export function Slide07() {
  const on = useOn();

  return (
    <Frame
      n={7}
      eyebrow="Practical Form Discipline"
      title={
        <>
          Real Form-এর <span className="hl">৩টা Input Trap</span>
        </>
      }
      bn="Invalid Isolation, Step Size আর Extra Invalid Classes"
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", width: "100%" }}>
        {TRAPS.map((t) => (
          <div
            key={t.title}
            className={stepCls(on(t.step), `card card-${t.tone}`)}
            style={{
              minHeight: "535px",
              padding: "36px 30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "22px" }}>
                <IconBadge icon={t.icon} size="xl" tone={t.iconTone} />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "15px",
                    fontWeight: 800,
                    padding: "6px 14px",
                    borderRadius: "999px",
                    background: "var(--bg-deep)",
                    color: t.accentVar,
                    border: "1px solid var(--gray-line)",
                  }}
                >
                  {t.tag}
                </span>
              </div>

              <div className="card-title" style={{ fontSize: "32px", color: t.accentVar, marginBottom: "18px" }}>
                {t.title}
              </div>

              <div
                style={{
                  padding: "20px 20px",
                  borderRadius: "14px",
                  background: "var(--bg-deep)",
                  border: "1px solid var(--gray-line)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "var(--cream)",
                  lineHeight: 1.45,
                }}
              >
                {t.example}
              </div>
            </div>

            <div className="bangla" style={{ fontSize: "23px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
              {t.bn}
            </div>
          </div>
        ))}
      </div>

      <Chip on={on(3)} tone="purple">
        Golden Form Habit: Valid একসাথে দাও, Invalid সবসময় একা একা test করো (1 Invalid = 1 Test Case)
      </Chip>
    </Frame>
  );
}
