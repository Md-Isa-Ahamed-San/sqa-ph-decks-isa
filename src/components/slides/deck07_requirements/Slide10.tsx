"use client";

import React from "react";
import { BookOpenCheck, Search, ListChecks, ClipboardCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, IconBadge, type Tone } from "./shared";

interface RecapItem {
  icon: LucideIcon;
  tone: Tone;
  iconTone: "accent" | "orange" | "blue" | "purple";
  title: string;
  en: string;
  bn: string;
}

const ITEMS: RecapItem[] = [
  {
    icon: BookOpenCheck,
    tone: "green",
    iconTone: "accent",
    title: "1. Read Early (Shift-Left)",
    en: "Review Test Basis before coding",
    bn: "Code শুরু হওয়ার আগেই doc চেক করে ভুল আটকাও",
  },
  {
    icon: Search,
    tone: "orange",
    iconTone: "orange",
    title: "2. Hunt Gaps",
    en: "Red-flag words · Error · Boundary · After-state",
    bn: "Vague শব্দ আর missing path খুঁজে প্রশ্ন বের করো",
  },
  {
    icon: ListChecks,
    tone: "blue",
    iconTone: "blue",
    title: "3. Story + Given-When-Then",
    en: "As a / I want / So that + Given / When / Then",
    bn: "বড় ছবির সাথে exact testable Done checklist clear করো",
  },
  {
    icon: ClipboardCheck,
    tone: "purple",
    iconTone: "purple",
    title: "4. Ask & Write Down",
    en: "PO · Designer · Dev → Jira Ticket",
    bn: "সঠিক মানুষকে প্রশ্ন করো, উত্তর ticket-এ লিখে রাখো",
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
      bn="Tanvir-এর Login journey থেকে আজকের ঝালাই"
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
              <div className="card-title" style={{ fontSize: "32px", marginBottom: "10px" }}>
                {it.title}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "20px", color: "var(--accent)", marginBottom: "12px" }}>
                {it.en}
              </div>
              <div className="bangla" style={{ fontSize: "25px", color: "var(--cream)", lineHeight: 1.5 }}>
                {it.bn}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Chip on tone="purple">
        Requirement clear হলে অর্ধেক bug code-এর আগেই আটকানো যায়।
      </Chip>
    </Frame>
  );
}
