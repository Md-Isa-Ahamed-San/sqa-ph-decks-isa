"use client";

import React from "react";
import { SlidersHorizontal, Lock, ShieldAlert, Space } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface BlindSpot {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "blue" | "purple" | "red" | "orange";
  accentVar: string;
  tag: string;
  title: string;
  example: string;
  bn: string;
}

const SPOTS: BlindSpot[] = [
  {
    step: 1,
    icon: SlidersHorizontal,
    tone: "blue",
    iconTone: "blue",
    accentVar: "var(--blue)",
    tag: "BLIND SPOT 01 · BVA",
    title: "Exact BVA Edges",
    example: "4th Failed Attempt → Error, NOT Locked",
    bn: "AI 5th attempt লেখে, কিন্তু ঠিক আগের 4th attempt boundary মিস করে",
  },
  {
    step: 2,
    icon: Lock,
    tone: "purple",
    iconTone: "purple",
    accentVar: "var(--purple)",
    tag: "BLIND SPOT 02 · STATE",
    title: "Locked State Interaction",
    example: "Account Locked + Valid Pass@123 → Blocked",
    bn: "Lock অবস্থায় সঠিক password দিলেও যে ঢুকতে দেওয়া যাবে না, তা AI ভাবে না",
  },
  {
    step: 3,
    icon: ShieldAlert,
    tone: "red",
    iconTone: "red",
    accentVar: "var(--red)",
    tag: "BLIND SPOT 03 · ISOLATION",
    title: "Error Masking",
    example: "Bad Email + Wrong Pass Together → Split!",
    bn: "একসাথে ২টা invalid দিলে একটা error আরেকটা bug ঢেকে দেয়",
  },
  {
    step: 4,
    icon: Space,
    tone: "orange",
    iconTone: "orange",
    accentVar: "var(--orange)",
    tag: "BLIND SPOT 04 · INPUT TRAP",
    title: "Spaces & Empty Inputs",
    example: `" rahim@test.com " · Empty ""`,
    bn: "Leading/trailing space বা খালি field-এর test AI প্রায়ই ভুলে যায়",
  },
];

export function Slide06() {
  const on = useOn();

  return (
    <Frame
      n={6}
      eyebrow="What AI Forgets · Edge-Case Checklist"
      title={
        <>
          4 Common <span className="hl">AI Blind Spots</span>
        </>
      }
      bn="AI শুধু ভুল বানায় না—এই ৪টা জরুরি Edge Case প্রায়ই বাদ দিয়ে দেয়"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", width: "100%" }}>
        {SPOTS.map((sp) => (
          <div
            key={sp.tag}
            className={stepCls(on(sp.step), `card card-${sp.tone}`)}
            style={{
              padding: "34px 34px",
              minHeight: "302px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "14px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <IconBadge icon={sp.icon} size="lg" tone={sp.iconTone} />
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "15px", fontWeight: 700, color: sp.accentVar, marginBottom: "4px" }}>
                  {sp.tag}
                </div>
                <div className="card-title" style={{ fontSize: "29px" }}>
                  {sp.title}
                </div>
              </div>
            </div>

            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "19px",
                fontWeight: 700,
                color: "var(--cream)",
                background: "var(--bg-deep)",
                border: "1px solid var(--gray-line)",
                borderRadius: "10px",
                padding: "12px 16px",
              }}
            >
              {sp.example}
            </div>

            <div className="bangla" style={{ fontSize: "22px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
              {sp.bn}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}
