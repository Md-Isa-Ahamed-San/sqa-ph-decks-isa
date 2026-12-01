"use client";

import React from "react";
import { FileCheck, Lock, Eye } from "lucide-react";
import { Frame, Grid, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: FileCheck,
    title: "Test case",
    lines: [
      "ID, title, steps, expected result"
    ],
    mono: [
      "TC_LOGIN_01",
      "rahim@test.com / Pass@123",
      "→ Dashboard খোলে"
    ],
    tone: "green"
  },
  {
    icon: Lock,
    title: "আরেকটা test case",
    mono: [
      "TC_LOGIN_05",
      "ভুল password × ৫",
      "→ account locked message"
    ],
    tone: "orange"
  },
  {
    icon: Eye,
    title: "Peer review",
    bn: "একজন peer test case-গুলো review করে",
    tone: "blue"
  }
];

export function Slide09() {
  return (
    <Frame n={9} eyebrow="Phase 3" title={<>Test case আর test data <span className="hl">লেখো</span></>} bn="লেখার details Module 02-এ">
      <Grid items={ITEMS} cols={3} />

    </Frame>
  );
}
