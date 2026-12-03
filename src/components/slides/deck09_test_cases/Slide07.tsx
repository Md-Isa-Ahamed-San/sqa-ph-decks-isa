"use client";

import React from "react";
import { RefreshCw, PlusCircle, Archive } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface MaintAction {
  step: number;
  icon: LucideIcon;
  tone: Tone;
  iconTone: "orange" | "accent" | "blue";
  accentVar: string;
  title: string;
  tag: string;
  example: string;
  bn: string;
}

const ACTIONS: MaintAction[] = [
  {
    step: 1,
    icon: RefreshCw,
    tone: "orange",
    iconTone: "orange",
    accentVar: "var(--orange)",
    title: "1. Update",
    tag: "RULE CHANGED",
    example: "Lockout: 5 attempts → 3 attempts (TC-LOG-03)",
    bn: "নিয়ম বদলালে Title, Test Data, ও Steps update করো — নাহলে মিথ্যা fail দেখাবে!",
  },
  {
    step: 2,
    icon: PlusCircle,
    tone: "green",
    iconTone: "accent",
    accentVar: "var(--accent)",
    title: "2. Add",
    tag: "NEW / BUG ESCAPE",
    example: `New feature · Trailing space bug ("rahim@test.com ")`,
    bn: "নতুন feature এলে বা production-এ নতুন bug ধরা পড়লে নতুন Test Case যোগ করো।",
  },
  {
    step: 3,
    icon: Archive,
    tone: "blue",
    iconTone: "blue",
    accentVar: "var(--blue)",
    title: "3. Retire / Archive",
    tag: "FEATURE REMOVED",
    example: "Status: Archived / Deprecated (No Hard-Delete)",
    bn: "কোনো feature বাদ গেলে delete না করে Archived মার্ক করো, যাতে পুরোনো history ঠিক থাকে।",
  },
];

export function Slide07() {
  const on = useOn();

  return (
    <Frame
      n={7}
      eyebrow="Living Test Suite"
      title={
        <>
          Test Case <span className="hl">Maintenance</span>: Suite-কে Alive রাখা
        </>
      }
      bn="Product-এর নিয়ম বদলালে Test Case-ও বদলায়"
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", width: "100%" }}>
        {ACTIONS.map((a) => (
          <div
            key={a.title}
            className={stepCls(on(a.step), `card card-${a.tone}`)}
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
                <IconBadge icon={a.icon} size="xl" tone={a.iconTone} />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "15px",
                    fontWeight: 800,
                    padding: "6px 14px",
                    borderRadius: "999px",
                    background: "var(--bg-deep)",
                    color: a.accentVar,
                    border: "1px solid var(--gray-line)",
                  }}
                >
                  {a.tag}
                </span>
              </div>

              <div className="card-title" style={{ fontSize: "34px", color: a.accentVar, marginBottom: "18px" }}>
                {a.title}
              </div>

              <div
                style={{
                  padding: "20px 22px",
                  borderRadius: "14px",
                  background: "var(--bg-deep)",
                  border: "1px solid var(--gray-line)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "var(--cream)",
                  lineHeight: 1.45,
                }}
              >
                {a.example}
              </div>
            </div>

            <div className="bangla" style={{ fontSize: "24px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
              {a.bn}
            </div>
          </div>
        ))}
      </div>

      <Chip on={on(3)} tone="purple">
        Test Case = Living Document · নিয়ম বদলালে Update, নতুন কিছু এলে Add, বাদ গেলে Archive
      </Chip>
    </Frame>
  );
}
