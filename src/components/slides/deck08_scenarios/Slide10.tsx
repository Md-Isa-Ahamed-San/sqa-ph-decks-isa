"use client";

import React from "react";
import { Map, GitFork, Layers, TableProperties } from "lucide-react";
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
    icon: Map,
    tone: "green",
    iconTone: "accent",
    title: "1. Map First",
    en: "Test Scenario = What to test (1 line)",
    bn: "Test Case-এর আগে এক-লাইনের Scenario map বানিয়ে নাও",
  },
  {
    icon: GitFork,
    tone: "blue",
    iconTone: "blue",
    title: "2. 1-to-Many",
    en: "Scenario = What · Test Case = How",
    bn: "একটা Scenario ভেঙে অনেকগুলো Test Case তৈরি হয়",
  },
  {
    icon: Layers,
    tone: "orange",
    iconTone: "orange",
    title: "3. 4 Lenses",
    en: "Positive · Negative · Edge · End-to-End",
    bn: "শুধু Happy Path না — চার দিক থেকেই bug ধরার চিন্তা করো",
  },
  {
    icon: TableProperties,
    tone: "purple",
    iconTone: "purple",
    title: "4. Matrix = Coverage Proof",
    en: "ID · Req ID · Sub-Area · Type · Priority",
    bn: "সব Scenario এক টেবিলে রাখলে কোনো বড় path বাদ পড়ে না",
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
      bn="Nadia-র Checkout journey থেকে আজকের ঝালাই"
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
        Scenario clear থাকলে একটাও বড় path আর বাদ পড়ে না।
      </Chip>
    </Frame>
  );
}
