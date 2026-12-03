"use client";

import React from "react";
import { Target, Unlink, CheckSquare, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface PracticeCard {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "accent" | "blue" | "orange" | "purple";
  accentVar: string;
  title: string;
  badge: string;
  mono: string;
  bn: string;
}

const PRACTICES: PracticeCard[] = [
  {
    step: 1,
    icon: Target,
    tone: "green",
    iconTone: "accent",
    accentVar: "var(--accent)",
    title: "1. Atomic",
    badge: "1 Test = 1 Goal",
    mono: "TC-LOG-01 (Valid) ≠ TC-LOG-02 (Wrong Pass)",
    bn: "একটা Test Case-এ একটাই goal রাখো; valid আর wrong একসাথে মেশাবে না",
  },
  {
    step: 2,
    icon: Unlink,
    tone: "blue",
    iconTone: "blue",
    accentVar: "var(--blue)",
    title: "2. Independent",
    badge: "Runs Solo",
    mono: "No hidden dependency on previous test run",
    bn: "প্রতিটা Test Case যেন আরেকটার ওপর depend না করে একা চলতে পারে",
  },
  {
    step: 3,
    icon: CheckSquare,
    tone: "orange",
    iconTone: "orange",
    accentVar: "var(--orange)",
    title: "3. Clear & Repeatable",
    badge: "Active Verbs",
    mono: "Open /login · Enter rahim@test.com · Click Login",
    bn: "Clear verb আর exact test data লেখো, যাতে যেকোনো QA একই result পায়",
  },
  {
    step: 4,
    icon: Layers,
    tone: "purple",
    iconTone: "purple",
    accentVar: "var(--purple)",
    title: "4. No Fragile UI Details",
    badge: "Future-Proof",
    mono: `"Click the Login button" (Not "blue button bottom-right")`,
    bn: "Color বা position বদলালেও যেন তোমার Test Case পুরোনো না হয়ে যায়",
  },
];

export function Slide05() {
  const on = useOn();

  return (
    <Frame
      n={5}
      eyebrow="Craft Standards"
      title={
        <>
          Clean Test Case লেখার <span className="hl">৪টা Best Practice</span>
        </>
      }
      bn="ছোট, স্বাধীন, clear, আর UI-বদলেও টিকে থাকে এমন লেখা"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "22px", width: "100%" }}>
        {PRACTICES.map((p) => (
          <div
            key={p.title}
            className={stepCls(on(p.step), `card card-${p.tone}`)}
            style={{
              padding: "34px 34px",
              minHeight: "296px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", marginBottom: "18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <IconBadge icon={p.icon} size="lg" tone={p.iconTone} />
                  <div className="card-title" style={{ fontSize: "30px" }}>
                    {p.title}
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "16px",
                    fontWeight: 700,
                    padding: "6px 14px",
                    borderRadius: "999px",
                    background: "var(--bg-deep)",
                    color: p.accentVar,
                    border: "1px solid var(--gray-line)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {p.badge}
                </span>
              </div>

              <div className="bangla" style={{ fontSize: "24px", color: "var(--cream)", lineHeight: 1.5 }}>
                {p.bn}
              </div>
            </div>

            <div
              style={{
                padding: "14px 18px",
                borderRadius: "12px",
                background: "var(--bg-deep)",
                border: "1px solid var(--gray-line)",
                fontFamily: "var(--font-mono)",
                fontSize: "19px",
                color: p.accentVar,
                lineHeight: 1.4,
              }}
            >
              {p.mono}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}
