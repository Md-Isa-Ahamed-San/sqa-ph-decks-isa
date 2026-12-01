"use client";

import React from "react";
import { Building2, ClipboardList, Repeat, Globe } from "lucide-react";
import { Frame, Grid, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: Building2,
    title: "Test Strategy",
    lines: [
      "উঁচু স্তরের নিয়ম",
      "পুরো company / product জুড়ে"
    ],
    tone: "purple",
    step: 1
  },
  {
    icon: ClipboardList,
    title: "Test Plan",
    lines: [
      "একটা project / release-এর",
      "বিস্তারিত পরিকল্পনা"
    ],
    tone: "green",
    step: 2
  },
  {
    icon: Repeat,
    title: "কতটা বদলায়",
    lines: [
      "Strategy: খুব কম বদলায়",
      "Plan: project বদলালে বদলায়"
    ],
    tone: "orange",
    step: 3
  },
  {
    icon: Globe,
    title: "উদাহরণ",
    mono: [
      "Login-এ Chrome + Firefox → Plan-এর কথা"
    ],
    bn: "নির্দিষ্ট feature আর project-এর সিদ্ধান্ত; ছোট team-এ Plan-এর ভেতরেই approach থাকে",
    tone: "blue",
    step: 4
  }
];

export function Slide15() {
  return (
    <Frame zoom={1.25} n={15} eyebrow="Strategy vs Plan" title={<><span className="hl">Strategy</span> আর <span className="hl">Plan</span> এক না</>} bn="পুরো company বনাম একটা project">
      <Grid items={ITEMS} cols={2} />

    </Frame>
  );
}
