"use client";

import React from "react";
import { ClipboardCheck, Hammer, ListChecks, PackageCheck } from "lucide-react";
import { Frame, Lane, Chip, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: ClipboardCheck,
    title: "Entry criteria মেলাও",
    bn: "আগে শর্ত দেখো",
    tone: "green"
  },
  {
    icon: Hammer,
    title: "Phase-এর কাজ",
    bn: "তারপর কাজ",
    tone: "blue"
  },
  {
    icon: ListChecks,
    title: "Exit criteria মেলাও",
    bn: "শেষে শর্ত দেখো",
    tone: "purple"
  },
  {
    icon: PackageCheck,
    title: "Deliverable তৈরি",
    bn: "তারপর পরের phase",
    tone: "orange"
  }
];

export function Slide04() {
  const on = useOn();
  return (
    <Frame n={4} eyebrow="Phase mechanics" title={<>Entry → কাজ → Exit → <span className="hl">Deliverable</span></>} bn="ছয়টা phase-এই একই নিয়ম">
      <Lane items={ITEMS} />
      <Chip on={on(4)} tone="orange">{"উদাহরণ: Test Case Development-এর Deliverable হলো test case আর test data"}</Chip>
    </Frame>
  );
}
