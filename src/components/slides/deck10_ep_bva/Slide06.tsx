"use client";

import React from "react";
import { LayoutGrid, Crosshair, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface LaneStep {
  step: number;
  badge: string;
  title: string;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "blue" | "accent" | "orange";
  accentVar: string;
  values: string;
  bn: string;
}

const LANE: LaneStep[] = [
  {
    step: 1,
    badge: "STEP 01",
    title: "EP Partition Map",
    icon: LayoutGrid,
    tone: "blue",
    iconTone: "blue",
    accentVar: "var(--blue)",
    values: "< 18  |  18 – 60  |  > 60",
    bn: "আগে requirement পড়ে সব Valid ও Invalid group আঁকো",
  },
  {
    step: 2,
    badge: "STEP 02",
    title: "Pin BVA Edges",
    icon: Crosshair,
    tone: "purple",
    iconTone: "accent",
    accentVar: "var(--accent)",
    values: "17 · 18  |  60 · 61",
    bn: "এই ৪টাই একাই ৩টা EP partition cover করে ফেলে!",
  },
  {
    step: 3,
    badge: "STEP 03",
    title: "+1 Nominal & Clean",
    icon: Sparkles,
    tone: "orange",
    iconTone: "orange",
    accentVar: "var(--orange)",
    values: "+ 30 (Valid) · Deduplicate",
    bn: "মাঝের ১টা স্বাভাবিক valid value যোগ করে duplicate বাদ দাও",
  },
];

const FINAL_FIVE = [
  { val: "17", role: "Invalid Low", bg: "var(--red-bg)", fg: "var(--red)", border: "var(--red-border)" },
  { val: "18", role: "Lower Edge", bg: "var(--purple-bg)", fg: "var(--accent)", border: "var(--purple-border)" },
  { val: "30", role: "Nominal Valid", bg: "var(--blue-bg)", fg: "var(--blue)", border: "var(--blue-border)" },
  { val: "60", role: "Upper Edge", bg: "var(--purple-bg)", fg: "var(--accent)", border: "var(--purple-border)" },
  { val: "61", role: "Invalid High", bg: "var(--red-bg)", fg: "var(--red)", border: "var(--red-border)" },
];

export function Slide06() {
  const on = useOn();

  return (
    <Frame
      n={6}
      eyebrow="Smart Coverage Workflow"
      title={
        <>
          EP + BVA Combine করার <span className="hl">৩ ধাপ</span>
        </>
      }
      bn="অসীম সংখ্যা থেকে মাত্র ৫টা smart value-তে full coverage (Age 18–60)"
    >
      {/* Special Form #3: 3-Step Horizontal Flow Lane with SVG Connectors */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 56px 1fr 56px 1fr",
          alignItems: "center",
          width: "100%",
        }}
      >
        {LANE.map((s, idx) => (
          <React.Fragment key={s.badge}>
            <div
              className={stepCls(on(s.step), `card card-${s.tone}`)}
              style={{
                minHeight: "485px",
                padding: "36px 30px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "18px",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                  <IconBadge icon={s.icon} size="lg" tone={s.iconTone} />
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "16px",
                      fontWeight: 800,
                      padding: "5px 14px",
                      borderRadius: "999px",
                      background: "var(--bg-deep)",
                      color: s.accentVar,
                      border: "1px solid var(--gray-line)",
                    }}
                  >
                    {s.badge}
                  </span>
                </div>

                <div className="card-title" style={{ fontSize: "30px", color: s.accentVar, marginBottom: "18px" }}>
                  {s.title}
                </div>

                <div
                  style={{
                    padding: "20px 18px",
                    borderRadius: "12px",
                    background: "var(--bg-deep)",
                    border: "1px solid var(--gray-line)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "22px",
                    fontWeight: 800,
                    color: "var(--cream)",
                    textAlign: "center",
                  }}
                >
                  {s.values}
                </div>
              </div>

              <div className="bangla" style={{ fontSize: "23px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
                {s.bn}
              </div>
            </div>

            {idx < LANE.length - 1 && (
              <svg
                width="56"
                height="36"
                viewBox="0 0 56 36"
                aria-hidden="true"
                style={{
                  opacity: on(s.step + 1) ? 1 : 0.2,
                  transition: "opacity 0.35s var(--ease-out-expo)",
                }}
              >
                <line x1="4" y1="18" x2="46" y2="18" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
                <polyline points="38,9 49,18 38,27" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step 3 Output Strip: The Final 5 Smart Values */}
      <div
        className={stepCls(on(3), "card card-green")}
        style={{
          padding: "26px 30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 800, color: "var(--accent)" }}>
            FINAL COMBINED SET (AGE 18–60)
          </div>
          <div className="bangla" style={{ fontSize: "21px", fontWeight: 600, color: "var(--cream)", marginTop: "4px" }}>
            অসীম সংখ্যা → মাত্র ৫টা smart value-তেই পূর্ণ coverage!
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          {FINAL_FIVE.map((f) => (
            <div
              key={f.val}
              style={{
                padding: "10px 18px",
                borderRadius: "12px",
                background: f.bg,
                border: `2px solid ${f.border}`,
                textAlign: "center",
                minWidth: "110px",
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "26px", fontWeight: 900, color: f.fg, lineHeight: 1.1 }}>
                {f.val}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "14px", fontWeight: 700, color: "var(--cream-muted)", marginTop: "4px" }}>
                {f.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}
