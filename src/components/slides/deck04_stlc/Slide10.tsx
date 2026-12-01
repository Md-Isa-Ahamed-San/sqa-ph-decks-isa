"use client";

import React from "react";
import { Server, UserCheck, Lock } from "lucide-react";
import { Frame, Grid, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: Server,
    title: "Build + tool",
    lines: [
      "Staging-এ build deployed",
      "Test-এর tool ready"
    ],
    bn: "Dev বা DevOps সাহায্য করে",
    tone: "blue"
  },
  {
    icon: UserCheck,
    title: "Test account + data",
    mono: [
      "rahim@test.com",
      "Pass@123"
    ],
    bn: "database-এ থাকতে হবে",
    tone: "green"
  },
  {
    icon: Lock,
    title: "Lock test-এর আলাদা account",
    bn: "test শেষে সেই account locked হয়ে যায়",
    tone: "orange"
  }
];

export function Slide10() {
  return (
    <Frame n={10} eyebrow="Phase 4" title={<>Test করার জায়গা <span className="hl">ready</span> করো</>} bn="Build, account, tool">
      <Grid items={ITEMS} cols={3} />

    </Frame>
  );
}
