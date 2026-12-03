"use client";

import React from "react";
import { FileCheck2, ShieldCheck, SlidersHorizontal, GitCompareArrows } from "lucide-react";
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
    icon: FileCheck2,
    tone: "green",
    iconTone: "accent",
    title: "1. 6-Attribute Blueprint",
    en: "ID · Title · Preconditions · Data · Steps · Expected",
    bn: "এই ৬টা field স্পষ্ট না থাকলে Test Case কখনোই repeatable হয় না",
  },
  {
    icon: ShieldCheck,
    tone: "blue",
    iconTone: "blue",
    title: "2. Negative Error = PASS",
    en: "Atomic · Independent · Clear · No Fragile UI",
    bn: "ভুল input-এ expected error দেখালে status PASS — Fail না!",
  },
  {
    icon: SlidersHorizontal,
    tone: "orange",
    iconTone: "orange",
    title: "3. Priority = Impact × Likelihood",
    en: "P0 Critical → P1 High → P2 Medium → P3 Low",
    bn: "সময় কম থাকলে আগে P0; সব Test Case-কে কখনোই P0 দেবে না",
  },
  {
    icon: GitCompareArrows,
    tone: "purple",
    iconTone: "purple",
    title: "4. Living Suite + RTM",
    en: "Update · Add · Archive · REQ ↔ TS ↔ TC",
    bn: "নিয়ম বদলালে suite আপডেট রাখো আর RTM-এ ২ সেকেন্ডে impact ধরো",
  },
];

export function Slide11() {
  return (
    <Frame
      n={11}
      eyebrow="Recap · Key Takeaways"
      title={
        <>
          ৪টা কথা <span className="hl">মনে রাখো</span>
        </>
      }
      bn="Farhan-এর Recipe Card থেকে আজকের ঝালাই"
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
              <div className="bangla" style={{ fontSize: "24px", color: "var(--cream)", lineHeight: 1.5 }}>
                {it.bn}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Chip on tone="purple">
        Test Case recipe-র মতো clear হলে যেকোনো QA চালিয়ে একই result পাবে।
      </Chip>
    </Frame>
  );
}
