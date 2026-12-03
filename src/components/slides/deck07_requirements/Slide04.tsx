"use client";

import React from "react";
import { Search, AlertTriangle, SlidersHorizontal, RotateCcw } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface LensItem {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "orange" | "red" | "blue" | "purple";
  title: string;
  mono: string;
  bn: string;
}

const LENSES: LensItem[] = [
  {
    step: 1,
    icon: Search,
    tone: "orange",
    iconTone: "orange",
    title: "1. Red-Flag Words",
    mono: "quickly · strong · too many · clear",
    bn: "সংখ্যা কই? Vague শব্দ দেখলেই থেমে exact সংখ্যা চাও",
  },
  {
    step: 2,
    icon: AlertTriangle,
    tone: "red",
    iconTone: "red",
    title: "2. Error Path",
    mono: "empty field · unregistered email",
    bn: "ভুল বা ফাঁকা input দিলে কী দেখাবে, বলা আছে?",
  },
  {
    step: 3,
    icon: SlidersHorizontal,
    tone: "blue",
    iconTone: "blue",
    title: "3. Boundary / Limit",
    mono: "min/max length · retry count",
    bn: "Password কত অক্ষর? কতবার ভুল করলে lock?",
  },
  {
    step: 4,
    icon: RotateCcw,
    tone: "purple",
    iconTone: "purple",
    title: "4. After-State",
    mono: "lock duration · unlock flow",
    bn: "Lock হলে কতক্ষণ থাকবে, আর unlock কীভাবে হবে?",
  },
];

const hlStyle: React.CSSProperties = {
  background: "var(--orange-bg)",
  color: "var(--orange)",
  border: "1px solid var(--orange-border)",
  padding: "2px 10px",
  borderRadius: "8px",
  fontWeight: 700,
};

export function Slide04() {
  const on = useOn();

  return (
    <Frame
      n={4}
      eyebrow="Reading Docs Like a QA"
      title={
        <>
          Unclear আর Missing কথা ধরার <span className="hl">৪টা চেক</span>
        </>
      }
      bn="Vague শব্দ দেখলেই থেমে প্রশ্ন করো"
    >
      {/* Highlighted raw requirement strip */}
      <div
        className="card reveal d3"
        style={{
          padding: "20px 28px",
          border: "1px solid var(--orange-border)",
          background: "var(--bg-card)",
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: "var(--font-display)", fontSize: "24px", color: "var(--cream)", lineHeight: 1.5 }}>
          &ldquo;User should log in <span style={hlStyle}>quickly</span> with a <span style={hlStyle}>strong password</span>.{" "}
          <span style={hlStyle}>Too many wrong tries</span> should lock the account and show a{" "}
          <span style={hlStyle}>clear error</span>.&rdquo;
        </div>
      </div>

      {/* 2x2 Matrix of 4 checks */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {LENSES.map((l) => (
          <div
            key={l.title}
            className={stepCls(on(l.step), `card card-${l.tone}`)}
            style={{ padding: "28px 30px", minHeight: "212px", display: "flex", gap: "20px", alignItems: "flex-start" }}
          >
            <IconBadge icon={l.icon} size="lg" tone={l.iconTone} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="card-title" style={{ fontSize: "30px", marginBottom: "8px" }}>
                {l.title}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "21px", color: "var(--orange)", marginBottom: "10px" }}>
                {l.mono}
              </div>
              <div className="bangla" style={{ fontSize: "24px", color: "var(--cream-muted)", lineHeight: 1.45 }}>
                {l.bn}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Chip on={on(4)} tone="orange">
        Requirement-এ কিছু লেখা না থাকলে সেটা সাথে সাথে bug না — আগে team-কে একটা question।
      </Chip>
    </Frame>
  );
}
