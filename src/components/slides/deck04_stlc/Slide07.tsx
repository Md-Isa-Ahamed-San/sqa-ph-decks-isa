"use client";

import React from "react";
import { FileText, CircleHelp, Timer, RefreshCw } from "lucide-react";
import { Frame, Grid, Chip, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: FileText,
    title: "Requirement",
    lines: [
      "User email + password দিয়ে login করবে।",
      "5 failed attempts-এর পর account lock হবে।"
    ],
    tone: "purple",
    step: 1,
    span: 3
  },
  {
    icon: CircleHelp,
    title: "5th না 6th?",
    bn: "কততম attempt-এ lock হবে?",
    tone: "orange",
    step: 2
  },
  {
    icon: Timer,
    title: "কতক্ষণ locked?",
    bn: "কতক্ষণ account locked থাকবে?",
    tone: "orange",
    step: 3
  },
  {
    icon: RefreshCw,
    title: "Counter reset?",
    bn: "সফল login-এ counter reset হবে কি না?",
    tone: "orange",
    step: 4
  }
];

export function Slide07() {
  const on = useOn();
  return (
    <Frame n={7} eyebrow="Phase 1" title={<>Requirement পড়ো, <span className="hl">প্রশ্ন</span> লেখো</>} bn="কী test করা যাবে, আর কী অস্পষ্ট">
      <Grid items={ITEMS} cols={3} />
      <Chip on={on(4)} tone="green">{"BA / PO / Dev-কে জিজ্ঞেস করো → উত্তর থেকে testable requirement list"}</Chip>
    </Frame>
  );
}
