"use client";

import React from "react";
import { Compass, Table2, ShieldAlert, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, type Tone } from "./shared";

interface RecapItem {
  icon: LucideIcon;
  tone: Tone;
  iconTone: "accent" | "blue" | "orange" | "purple";
  title: string;
  en: string;
  bn: string;
}

const ITEMS: RecapItem[] = [
  {
    icon: Compass,
    tone: "blue",
    iconTone: "blue",
    title: "1. When to Use",
    en: "Multi-Condition = Decision Table · History = State Transition",
    bn: "একটার বেশি condition মিলে rule বানালে Decision Table, আর state-এ depend করলে State Transition",
  },
  {
    icon: Table2,
    tone: "green",
    iconTone: "accent",
    title: "2. Decision Table (2^N)",
    en: "N Conditions = 2^N Rules · Collapse with '-'",
    bn: "Nটা Yes/No condition মানে 2^Nটা rule; '-' (Don't-Care) বসিয়ে duplicate column কমান",
  },
  {
    icon: ShieldAlert,
    tone: "orange",
    iconTone: "orange",
    title: "3. State Transition (4 Parts)",
    en: "State, Input, Transition, Output · Block Invalid Transitions",
    bn: "শুধু Valid arrow না, State Table দিয়ে Invalid Transition-ও block হচ্ছে কি না check করুন",
  },
  {
    icon: Layers,
    tone: "purple",
    iconTone: "purple",
    title: "4. Right Tool Picker",
    en: "Range = EP/BVA · Rules = Decision Table · Flow = State",
    bn: "একই Checkout feature-এ field range, discount rule আর order status-এ তিনটাই কাজে লাগে",
  },
];

export function Slide10() {
  return (
    <Frame
      n={10}
      eyebrow="Recap · Key Takeaways"
      title={
        <>
          আজকের <span className="hl">ঝালাই</span> (Recap)
        </>
      }
      bn="Sadia-র café আর rahim@test.com-এর Checkout থেকে ৪টা মূল কথা"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "22px", width: "100%" }}>
        {ITEMS.map((it, idx) => (
          <div
            key={it.title}
            className={`card card-${it.tone} reveal d${3 + idx}`}
            style={{
              padding: "34px 36px",
              minHeight: "262px",
              display: "flex",
              gap: "22px",
              alignItems: "flex-start",
            }}
          >
            <IconBadge icon={it.icon} size="xl" tone={it.iconTone} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="card-title" style={{ fontSize: "30px", marginBottom: "10px" }}>
                {it.title}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "19px", color: "var(--accent)", marginBottom: "12px" }}>
                {it.en}
              </div>
              <div className="bangla" style={{ fontSize: "23px", color: "var(--cream)", lineHeight: 1.5 }}>
                {it.bn}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Chip on tone="purple">
        সব case মুখস্থ না—rule ছক আর state map করলেই আসল business-logic bug ধরা পড়ে।
      </Chip>
    </Frame>
  );
}
