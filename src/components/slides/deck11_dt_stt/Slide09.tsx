"use client";

import React from "react";
import { SlidersHorizontal, Table2, GitBranch } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface PickerCol {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "accent" | "blue" | "purple";
  title: string;
  when: string;
  example: string;
  bn: string;
}

const COLS: PickerCol[] = [
  {
    step: 1,
    icon: SlidersHorizontal,
    tone: "blue",
    iconTone: "blue",
    title: "EP + BVA",
    when: "Single Input Range / List",
    example: "Password 8–20 · Age 18–60",
    bn: "একটা field-এর valid/invalid group আর border check করতে",
  },
  {
    step: 2,
    icon: Table2,
    tone: "green",
    iconTone: "accent",
    title: "Decision Table",
    when: "2+ Conditions Combined",
    example: "Member + Cart + Coupon → Discount",
    bn: "অনেকগুলো condition একসাথে মিলে একটা action ঠিক করলে",
  },
  {
    step: 3,
    icon: GitBranch,
    tone: "purple",
    iconTone: "purple",
    title: "State Transition",
    when: "State History & Flow",
    example: "Order Status · 5 Failed Login Lock",
    bn: "আগের অবস্থার ওপর পরের behavior depend করলে",
  },
];

export function Slide09() {
  const on = useOn();

  return (
    <Frame
      n={9}
      eyebrow="Technique Picker · Complete Map"
      title={
        <>
          Which <span className="hl">Black-Box Technique</span>?
        </>
      }
      bn="Feature-এর ধরন দেখলেই বুঝবেন কোন technique কখন লাগবে"
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", width: "100%" }}>
        {COLS.map((c) => (
          <div
            key={c.title}
            className={stepCls(on(c.step), `card card-${c.tone}`)}
            style={{
              padding: "36px 32px",
              minHeight: "420px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "18px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <IconBadge icon={c.icon} size="xl" tone={c.iconTone} />
              <div className="card-title" style={{ fontSize: "32px" }}>{c.title}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 700, color: "var(--accent)" }}>
                {c.when}
              </div>
              <div className="bangla" style={{ fontSize: "23px", color: "var(--cream)", lineHeight: 1.5 }}>
                {c.bn}
              </div>
            </div>

            <div
              style={{
                padding: "14px 18px",
                borderRadius: "10px",
                background: "var(--bg-deep)",
                border: "1px solid var(--gray-line)",
                fontFamily: "var(--font-mono)",
                fontSize: "18px",
                color: "var(--cream-muted)",
              }}
            >
              {c.example}
            </div>
          </div>
        ))}
      </div>

      <Chip on={on(3)} tone="purple">
        একই <strong>Checkout</strong> feature-এ এই তিনটা technique একসাথেও কাজে লাগে!
      </Chip>
    </Frame>
  );
}
