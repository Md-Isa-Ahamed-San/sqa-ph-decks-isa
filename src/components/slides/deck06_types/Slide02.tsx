"use client";

import React from "react";
import { CircleCheck, Gauge } from "lucide-react";
import { Chip, Frame, Grid, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: CircleCheck, title: "Functional", bn: "কী কাজ করছে?", lines: ["সঠিক login → Dashboard", "ভুল password → error"], tone: "green", step: 1 },
  { icon: Gauge, title: "Non-functional", bn: "কেমন ভাবে করছে?", lines: ["৩ সেকেন্ডের মধ্যে load", "সংখ্যার target লাগে"], tone: "blue", step: 2 },
];

export function Slide02() {
  const on = useOn();
  return (
    <Frame n={2} zoom={1.5} eyebrow="বড় ভাগ" title={<><span className="hl">কাজ</span> করে কি না, আর <span className="hl">কেমন</span> করে</>} bn="একই Login, দুটো আলাদা প্রশ্ন">
      <Grid items={ITEMS} cols={2} />
      <Chip on={on(2)} tone="purple">Level বলে কোথায় test করছি, Type বলে কী ধরনের check।</Chip>
    </Frame>
  );
}
