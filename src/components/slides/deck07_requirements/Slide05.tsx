"use client";

import React from "react";
import { FileText, UserCheck, LogIn, Shield } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface BranchItem {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "accent" | "blue" | "orange";
  strokeVar: string;
  yTarget: number;
  keyword: string;
  questionBn: string;
  example: string;
  noteBn: string;
}

const BRANCHES: BranchItem[] = [
  {
    step: 1,
    icon: UserCheck,
    tone: "purple",
    iconTone: "accent",
    strokeVar: "var(--accent)",
    yTarget: 98,
    keyword: "As a",
    questionBn: "কে use করবে? (Role)",
    example: '"As a registered user"',
    noteBn: "Guest বা admin না — শুধু registered user",
  },
  {
    step: 2,
    icon: LogIn,
    tone: "blue",
    iconTone: "blue",
    strokeVar: "var(--blue)",
    yTarget: 310,
    keyword: "I want",
    questionBn: "কী কাজ করবে? (Action)",
    example: '"I want to log in with my email and password"',
    noteBn: "Core feature-এর exact কাজ",
  },
  {
    step: 3,
    icon: Shield,
    tone: "orange",
    iconTone: "orange",
    strokeVar: "var(--orange)",
    yTarget: 522,
    keyword: "So that",
    questionBn: "কেন করবে? (Value)",
    example: '"So that I can safely access my dashboard"',
    noteBn: "এখান থেকেই Tanvir বোঝে — safety খুব জরুরি!",
  },
];

export function Slide05() {
  const on = useOn();

  return (
    <Frame
      n={5}
      eyebrow="Agile Requirement Format"
      title={
        <>
          User Story-র <span className="hl">৩টা সহজ ভাগ</span>
        </>
      }
      bn="User-এর চোখ দিয়ে লেখা ছোট requirement"
    >
      <style>{`
        .us-branch-path {
          stroke-dasharray: 420;
          stroke-dashoffset: 420;
          transition: stroke-dashoffset 0.7s var(--ease-out-expo), opacity 0.4s var(--ease-out-expo);
          opacity: 0.18;
        }
        .us-branch-path.us-drawn {
          stroke-dashoffset: 0;
          opacity: 1;
        }
        @media (prefers-reduced-motion: reduce) {
          .us-branch-path { transition: none; }
        }
      `}</style>

      {/* Special Form #1: Tree / Branching Diagram (1 root -> 3 cubic-Bézier branches) */}
      <div style={{ display: "flex", alignItems: "center", width: "100%", height: "620px" }}>
        {/* Root Card */}
        <div
          className="card card-purple reveal d3"
          style={{
            width: "450px",
            flexShrink: 0,
            padding: "42px 34px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            border: "1px solid rgba(var(--accent-rgb), 0.55)",
          }}
        >
          <IconBadge icon={FileText} size="xl" tone="accent" />
          <div className="card-title" style={{ fontSize: "36px", lineHeight: 1.2 }}>
            Login User Story
          </div>
          <div className="bangla" style={{ fontSize: "23px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
            লম্বা ৫০ পেজের doc-এর বদলে ছোট্ট, user-focused একটা গল্প
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "6px" }}>
            {["As a", "I want", "So that"].map((k) => (
              <span
                key={k}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "19px",
                  fontWeight: 700,
                  padding: "6px 14px",
                  borderRadius: "10px",
                  background: "var(--bg-deep)",
                  color: "var(--accent)",
                  border: "1px solid rgba(var(--accent-rgb), 0.35)",
                }}
              >
                {k}
              </span>
            ))}
          </div>
        </div>

        {/* SVG Branching Curves */}
        <svg
          width="200"
          height="620"
          viewBox="0 0 200 620"
          aria-hidden="true"
          style={{ flexShrink: 0, overflow: "visible" }}
        >
          {BRANCHES.map((b) => {
            const active = on(b.step);
            const d = `M 0 310 C 100 310, 100 ${b.yTarget}, 200 ${b.yTarget}`;
            return (
              <g key={b.keyword}>
                <path
                  d={d}
                  fill="none"
                  stroke={b.strokeVar}
                  strokeWidth="4"
                  strokeLinecap="round"
                  className={`us-branch-path${active ? " us-drawn" : ""}`}
                />
                <circle
                  cx="200"
                  cy={b.yTarget}
                  r="7"
                  fill={b.strokeVar}
                  style={{ opacity: active ? 1 : 0.2, transition: "opacity 0.4s var(--ease-out-expo)" }}
                />
              </g>
            );
          })}
          <circle cx="0" cy="310" r="8" fill="var(--accent)" />
        </svg>

        {/* 3 Stacked Branch Cards */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "620px" }}>
          {BRANCHES.map((b) => (
            <div
              key={b.keyword}
              className={stepCls(on(b.step), `card card-${b.tone}`)}
              style={{
                height: "194px",
                padding: "26px 30px",
                display: "flex",
                alignItems: "center",
                gap: "22px",
              }}
            >
              <IconBadge icon={b.icon} size="lg" tone={b.iconTone} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "6px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "28px", color: b.strokeVar }}>
                    {b.keyword}
                  </span>
                  <span className="bangla" style={{ fontSize: "22px", color: "var(--cream-muted)", fontWeight: 600 }}>
                    — {b.questionBn}
                  </span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "24px", fontWeight: 700, color: "var(--cream)", marginBottom: "4px" }}>
                  {b.example}
                </div>
                <div className="bangla" style={{ fontSize: "21px", color: "var(--cream-muted)" }}>
                  {b.noteBn}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}
