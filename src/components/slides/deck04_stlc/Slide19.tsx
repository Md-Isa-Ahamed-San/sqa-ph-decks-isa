"use client";

import React from "react";
import { Layers, History, Sigma } from "lucide-react";
import { Frame, Grid, Chip, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: Layers,
    title: "Work Breakdown",
    lines: [
      "কাজ ছোট ভাগে ভেঙে সময় যোগ করো"
    ],
    mono: [
      "12 × 15 = 180 মিনিট",
      "12 × 5 = 60 মিনিট"
    ],
    tone: "green",
    step: 1
  },
  {
    icon: History,
    title: "Experience-based",
    bn: "আগের একই ধরনের কাজের সময় দেখে আন্দাজ",
    tone: "blue",
    step: 2
  },
  {
    icon: Sigma,
    title: "Three-point",
    mono: [
      "(O + 4M + P) / 6"
    ],
    more: {
      step: 4,
      mono: [
        "O = 4, M = 6, P = 12",
        "(4 + 24 + 12) / 6 ≈ 6.7 ঘণ্টা"
      ]
    },
    tone: "orange",
    step: 3
  }
];

export function Slide19() {
  const on = useOn();
  return (
    <Frame n={19} eyebrow="Estimation" title={<>আগেই <span className="hl">আন্দাজ</span> করা</>} bn="testing-এ কতটা সময় লাগবে">
      <Grid items={ITEMS} cols={3} />
      <Chip on={on(1)} tone="blue">{"এখানের সব সংখ্যা উদাহরণ"}</Chip>
    </Frame>
  );
}
