"use client";

import React from "react";
import { LayoutGrid, ScanLine, SlidersHorizontal, ShieldCheck } from "lucide-react";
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
    icon: LayoutGrid,
    tone: "green",
    iconTone: "accent",
    title: "1. Equivalence Partitioning",
    en: "Valid + Invalid Low (< Min) + Invalid High (> Max)",
    bn: "একই আচরণের হাজারটা input-কে group করে প্রতিটা থেকে মাত্র ১টা value নাও",
  },
  {
    icon: ScanLine,
    tone: "blue",
    iconTone: "blue",
    title: "2. Boundary Value Analysis",
    en: "Ordered Partitions Only · Catches < vs <= Bugs",
    bn: "Off-by-one bug ধরে ঠিক border-এ; dropdown-এ BVA না, শুধু EP!",
  },
  {
    icon: SlidersHorizontal,
    tone: "orange",
    iconTone: "orange",
    title: "3. 2-Point vs 3-Point BVA",
    en: "2-Point = 4 Values · High-Risk 3-Point = 6 Values",
    bn: "প্রতি border-এ ২টা করে ৪টা; টাকা-পয়সার high-risk field হলে ৩টা করে ৬টা",
  },
  {
    icon: ShieldCheck,
    tone: "purple",
    iconTone: "purple",
    title: "4. Combine + Isolate Invalids",
    en: "5–7 Smart Values · 1 Invalid per Test Case",
    bn: "EP + BVA মিলিয়ে কম test, আর Invalid সবসময় আলাদা Test Case-এ test করো",
  },
];

export function Slide10() {
  return (
    <Frame
      n={10}
      eyebrow="Recap · Key Takeaways"
      title={
        <>
          ৪টা কথা <span className="hl">মনে রাখো</span>
        </>
      }
      bn="Nabila-র Height Gate থেকে আজকের ঝালাই"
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
        সব input না, smart partition আর exact boundary-ই ধরে আসল bug।
      </Chip>
    </Frame>
  );
}
