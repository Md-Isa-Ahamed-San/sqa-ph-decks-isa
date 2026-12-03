"use client";

import React from "react";
import { XCircle, AlertTriangle, CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface GranularityCol {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "red" | "orange" | "accent";
  accentVar: string;
  label: string;
  tag: string;
  quote: string;
  whyBn: string;
}

const COLS: GranularityCol[] = [
  {
    step: 1,
    icon: XCircle,
    tone: "red",
    iconTone: "red",
    accentVar: "var(--red)",
    label: "Too Broad",
    tag: "AVOID",
    quote: '"Verify Checkout works"',
    whyBn: "খুব বেশি বড় — Coupon, Address, নাকি Card decline test হবে, কিছুই বোঝা যায় না!",
  },
  {
    step: 2,
    icon: AlertTriangle,
    tone: "orange",
    iconTone: "orange",
    accentVar: "var(--orange)",
    label: "Too Tiny",
    tag: "AVOID",
    quote: '"Verify typing SAVE10 shows capital letters"',
    whyBn: "খুব বেশি ছোট — এটা Test Case-এর detail, high-level Scenario না।",
  },
  {
    step: 3,
    icon: CheckCircle2,
    tone: "green",
    iconTone: "accent",
    accentVar: "var(--accent)",
    label: "Just Right",
    tag: "GOOD",
    quote: '"TS-CHK-03: Verify applying a valid coupon reduces order total"',
    whyBn: "এক লাইনে পরিষ্কার একটা business rule — এখান থেকেই অনেক Test Case বের হবে।",
  },
];

export function Slide07() {
  const on = useOn();

  return (
    <Frame
      n={7}
      eyebrow="Quality Standards"
      title={
        <>
          ঠিক সাইজ (<span className="hl">Granularity</span>) আর Naming Rule
        </>
      }
      bn="খুব বড় না, খুব ছোট না — এক লাইনে একটাই rule"
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", width: "100%" }}>
        {COLS.map((c) => (
          <div
            key={c.label}
            className={stepCls(on(c.step), `card card-${c.tone}`)}
            style={{
              minHeight: "535px",
              padding: "38px 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "22px" }}>
                <IconBadge icon={c.icon} size="xl" tone={c.iconTone} />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "16px",
                    fontWeight: 800,
                    padding: "6px 14px",
                    borderRadius: "999px",
                    background: "var(--bg-deep)",
                    color: c.accentVar,
                    border: "1px solid var(--gray-line)",
                  }}
                >
                  {c.tag}
                </span>
              </div>

              <div className="card-title" style={{ fontSize: "34px", color: c.accentVar, marginBottom: "18px" }}>
                {c.label}
              </div>

              <div
                style={{
                  padding: "20px 22px",
                  borderRadius: "14px",
                  background: "var(--bg-deep)",
                  border: "1px solid var(--gray-line)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "21px",
                  fontWeight: 600,
                  color: "var(--cream)",
                  lineHeight: 1.45,
                }}
              >
                {c.quote}
              </div>
            </div>

            <div className="bangla" style={{ fontSize: "24px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
              {c.whyBn}
            </div>
          </div>
        ))}
      </div>

      <Chip on={on(3)} tone="purple">
        ৩টা Clean Rule: Verify দিয়ে শুরু · এক লাইনে একটাই rule · Consistent ID (TS-CHK-01)
      </Chip>
    </Frame>
  );
}
