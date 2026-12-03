"use client";

import React from "react";
import { Bot, FileCode2, ScanSearch, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, type Tone } from "./shared";

interface RecapItem {
  icon: LucideIcon;
  tone: Tone;
  iconTone: "blue" | "accent" | "orange" | "purple";
  title: string;
  en: string;
  bn: string;
}

const ITEMS: RecapItem[] = [
  {
    icon: Bot,
    tone: "blue",
    iconTone: "blue",
    title: "1. Assistant, Not Oracle",
    en: "Fast Drafting Speed · Human Holds Final Sign-Off",
    bn: "AI শুধু fast draft দেয়; verify না করে কখনোই copy-paste করবেন না",
  },
  {
    icon: FileCode2,
    tone: "green",
    iconTone: "accent",
    title: "2. R-C-C-F + Privacy",
    en: "Role · Context · Criteria · Format · Dummy Data Only",
    bn: "Clear structure দিন, আর Public AI-তে কখনোই real user data দেবেন না",
  },
  {
    icon: ScanSearch,
    tone: "orange",
    iconTone: "orange",
    title: "3. Hallucinations & Blind Spots",
    en: "Phantom UI · 3 vs 5 Rule · Missing BVA & Error Masking",
    bn: "AI-এর বানানো ভুল আর বাদ পড়া 4th attempt বা locked state নিজে ধরুন",
  },
  {
    icon: ShieldCheck,
    tone: "purple",
    iconTone: "purple",
    title: "4. 4-Step HITL Gate",
    en: "Align AC → Fix Data → Add BVA → ID & Priority",
    bn: "এই ৪ ধাপের Human Gate পার করলেই suite হবে production-ready",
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
      bn="Tariq-এর Super-Fast Intern থেকে ৪টা মূল কথা"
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
        AI দেয় speed, কিন্তু Test Suite-এর quality-র মালিক আপনি।
      </Chip>
    </Frame>
  );
}
