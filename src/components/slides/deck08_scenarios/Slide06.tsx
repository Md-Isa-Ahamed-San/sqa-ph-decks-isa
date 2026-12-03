"use client";

import React from "react";
import { CheckCircle2, ShieldAlert, Zap, Route } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface LensCard {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "accent" | "red" | "orange" | "blue";
  accentVar: string;
  title: string;
  badge: string;
  mono: string;
  bn: string;
}

const LENSES: LensCard[] = [
  {
    step: 1,
    icon: CheckCircle2,
    tone: "green",
    iconTone: "accent",
    accentVar: "var(--accent)",
    title: "1. Positive (Happy Path)",
    badge: "Valid Input",
    mono: "SAVE10 → ৳1,200 কমে ৳1,080",
    bn: "সব ঠিক input দিলে feature ঠিকঠাক কাজ করে কি না",
  },
  {
    step: 2,
    icon: ShieldAlert,
    tone: "red",
    iconTone: "red",
    accentVar: "var(--red)",
    title: "2. Negative",
    badge: "Expected Error = Pass!",
    mono: "EXPIRED50 · Blank Address · Declined Card",
    bn: "ভুল input বা failed payment-এ crash না করে ঠিক error দেখায় কি না",
  },
  {
    step: 3,
    icon: Zap,
    tone: "orange",
    iconTone: "orange",
    accentVar: "var(--orange)",
    title: "3. Edge",
    badge: "Unusual Action",
    mono: "Double-click Place Order → Only 1 Order",
    bn: "দ্রুত দুবার click করলে যেন দুটো duplicate order তৈরি না হয়",
  },
  {
    step: 4,
    icon: Route,
    tone: "blue",
    iconTone: "blue",
    accentVar: "var(--blue)",
    title: "4. End-to-End (E2E)",
    badge: "Full Journey",
    mono: "rahim@test.com → SAVE10 → Dhaka → COD → #ORD-1042",
    bn: "Cart থেকে Order Confirmation ও Cart empty — পুরো flow একসাথে",
  },
];

export function Slide06() {
  const on = useOn();

  return (
    <Frame
      n={6}
      eyebrow="Complete QA Thinking"
      title={
        <>
          Happy Path-এর বাইরে <span className="hl">৪টা Lens</span>
        </>
      }
      bn="আসল bug ধরতে চার দিক থেকেই ভাবো"
    >
      {/* 2x2 Matrix filling ~85% of the free vertical area */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "22px", width: "100%" }}>
        {LENSES.map((l) => (
          <div
            key={l.title}
            className={stepCls(on(l.step), `card card-${l.tone}`)}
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
                  <IconBadge icon={l.icon} size="lg" tone={l.iconTone} />
                  <div className="card-title" style={{ fontSize: "30px" }}>
                    {l.title}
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
                    color: l.accentVar,
                    border: "1px solid var(--gray-line)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {l.badge}
                </span>
              </div>

              <div className="bangla" style={{ fontSize: "25px", color: "var(--cream)", lineHeight: 1.5 }}>
                {l.bn}
              </div>
            </div>

            <div
              style={{
                padding: "14px 18px",
                borderRadius: "12px",
                background: "var(--bg-deep)",
                border: "1px solid var(--gray-line)",
                fontFamily: "var(--font-mono)",
                fontSize: "20px",
                color: l.accentVar,
                lineHeight: 1.4,
              }}
            >
              {l.mono}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}
