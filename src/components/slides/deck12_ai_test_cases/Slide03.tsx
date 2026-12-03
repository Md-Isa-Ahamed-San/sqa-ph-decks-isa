"use client";

import React from "react";
import { UserCheck, Layers, ListChecks, Table2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface PromptStep {
  step: number;
  letter: string;
  title: string;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "blue" | "purple" | "orange" | "accent";
  accentVar: string;
  snippet: string;
  bn: string;
}

const STEPS: PromptStep[] = [
  {
    step: 1,
    letter: "R",
    title: "1. Role",
    icon: UserCheck,
    tone: "blue",
    iconTone: "blue",
    accentVar: "var(--blue)",
    snippet: `"Act as a Senior QA Engineer"`,
    bn: "AI-কে QA-র মতো চিন্তা করতে বলুন",
  },
  {
    step: 2,
    letter: "C",
    title: "2. Context",
    icon: Layers,
    tone: "purple",
    iconTone: "purple",
    accentVar: "var(--purple)",
    snippet: "Login Fields + Out of Scope",
    bn: "কী আছে আর কী নেই বলুন, নাহলে AI নিজে বানাবে",
  },
  {
    step: 3,
    letter: "C",
    title: "3. Criteria",
    icon: ListChecks,
    tone: "orange",
    iconTone: "orange",
    accentVar: "var(--orange)",
    snippet: "Exact ACs + EP / BVA",
    bn: "Exact Acceptance Criteria ও technique বলে দিন",
  },
  {
    step: 4,
    letter: "F",
    title: "4. Format",
    icon: Table2,
    tone: "green",
    iconTone: "accent",
    accentVar: "var(--accent)",
    snippet: "TC ID | Data | Steps | Expected",
    bn: "Exact table columns দিন যাতে Sheets-এ তোলা যায়",
  },
];

export function Slide03() {
  const on = useOn();

  return (
    <Frame
      n={3}
      eyebrow="Prompt Engineering for QA"
      title={
        <>
          The 4-Part Prompt: <span className="hl">R-C-C-F Formula</span>
        </>
      }
      bn="ভাসা-ভাসা prompt না—এই ৪টা অংশ দিলে clean draft আসবে"
    >
      {/* Special Form #1: 4-Step Horizontal ProcessLane with SVG Arrows */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 40px 1fr 40px 1fr 40px 1fr",
          alignItems: "center",
          width: "100%",
        }}
      >
        {STEPS.map((s, idx) => (
          <React.Fragment key={s.title}>
            <div
              className={stepCls(on(s.step), `card card-${s.tone}`)}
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
                  <IconBadge icon={s.icon} size="lg" tone={s.iconTone} />
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "26px",
                      fontWeight: 900,
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      background: "var(--bg-deep)",
                      color: s.accentVar,
                      border: "1px solid var(--gray-line)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {s.letter}
                  </span>
                </div>

                <div className="card-title" style={{ fontSize: "28px", color: s.accentVar, marginBottom: "18px" }}>
                  {s.title}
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
                  {s.snippet}
                </div>
              </div>

              <div className="bangla" style={{ fontSize: "22px", color: "var(--cream-muted)", lineHeight: 1.55 }}>
                {s.bn}
              </div>
            </div>

            {idx < STEPS.length - 1 && (
              <div style={{ display: "flex", justifyContent: "center", opacity: on(s.step + 1) ? 1 : 0.25, transition: "opacity 0.35s ease" }}>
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
        ভাসা-ভাসা &quot;Write login test cases&quot; নয়—সবসময় R-C-C-F দিয়ে AI-কে গাইড করুন।
      </Chip>
    </Frame>
  );
}
