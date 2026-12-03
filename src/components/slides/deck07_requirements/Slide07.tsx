"use client";

import React from "react";
import { MapPin, MousePointerClick, CheckSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface LaneStep {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "accent" | "blue" | "orange";
  keyword: string;
  roleBn: string;
  bodyBn: string;
  mono: string;
  extra?: string;
}

const STEPS: LaneStep[] = [
  {
    step: 1,
    icon: MapPin,
    tone: "purple",
    iconTone: "accent",
    keyword: "Given",
    roleBn: "শুরুর অবস্থা (Precondition)",
    bodyBn: "আগেই ৪ বার ভুল password দিয়েছে",
    mono: "rahim@test.com · Login page",
  },
  {
    step: 2,
    icon: MousePointerClick,
    tone: "blue",
    iconTone: "blue",
    keyword: "When",
    roleBn: "User-এর কাজ (Action)",
    bodyBn: "5th বার ভুল password দিয়ে Login click করে",
    mono: "Wrong@999 → Click Login",
  },
  {
    step: 3,
    icon: CheckSquare,
    tone: "green",
    iconTone: "orange",
    keyword: "Then",
    roleBn: "চোখে দেখা Result (Outcome)",
    bodyBn: "Account ১৫ মিনিটের জন্য lock হয়",
    mono: 'And → "Account locked. Try again in 15 minutes."',
  },
];

function DrawnArrow({ on }: { on: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
      <svg width="58" height="36" viewBox="0 0 58 36" aria-hidden="true">
        <line
          x1="4"
          y1="18"
          x2="46"
          y2="18"
          stroke="var(--accent)"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{
            strokeDasharray: 50,
            strokeDashoffset: on ? 0 : 50,
            opacity: on ? 1 : 0.2,
            transition: "stroke-dashoffset 0.5s var(--ease-out-expo), opacity 0.4s var(--ease-out-expo)",
          }}
        />
        <polyline
          points="38,10 48,18 38,26"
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

export function Slide07() {
  const on = useOn();

  return (
    <Frame
      n={7}
      eyebrow="Clean AC Format · BDD"
      title={
        <>
          <span className="hl">Given – When – Then</span> দিয়ে Clear AC
        </>
      }
      bn="শুরুর অবস্থা → কাজ → চোখে দেখা result"
    >
      {/* Special Form #2: Sequential ProcessLane (3 cards + drawn SVG arrows) */}
      <div style={{ display: "flex", alignItems: "stretch", gap: "8px", width: "100%" }}>
        {STEPS.map((s, idx) => (
          <React.Fragment key={s.keyword}>
            {idx > 0 && <DrawnArrow on={on(s.step)} />}
            <div
              className={stepCls(on(s.step), `card card-${s.tone}`)}
              style={{
                flex: 1,
                minWidth: 0,
                minHeight: "515px",
                padding: "36px 32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
                  <IconBadge icon={s.icon} size="xl" tone={s.iconTone} />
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

                <div style={{ fontFamily: "var(--font-mono)", fontSize: "44px", fontWeight: 800, color: "var(--accent)", marginBottom: "10px" }}>
                  {s.keyword}
                </div>
                <div className="bangla" style={{ fontSize: "24px", fontWeight: 600, color: "var(--cream-muted)", marginBottom: "22px" }}>
                  {s.roleBn}
                </div>
                <div className="bangla" style={{ fontSize: "26px", color: "var(--cream)", lineHeight: 1.5 }}>
                  {s.bodyBn}
                </div>
              </div>

              <div
                style={{
                  marginTop: "24px",
                  padding: "18px 20px",
                  borderRadius: "12px",
                  background: "var(--bg-deep)",
                  border: "1px solid var(--gray-line)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "21px",
                  color: "var(--orange)",
                  lineHeight: 1.45,
                  wordBreak: "break-word",
                }}
              >
                {s.mono}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>

      <Chip on={on(3)} tone="blue">
        শুধু automation না — manual QA-র জন্যেও সেরা checklist · আর Then কখনো vague হবে না।
      </Chip>
    </Frame>
  );
}
