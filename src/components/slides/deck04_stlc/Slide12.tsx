"use client";

import React from "react";
import { FileText, ChartColumn, Archive } from "lucide-react";
import { Frame, Grid, Chip, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: FileText,
    title: "Test Summary Report",
    lines: [
      "কতগুলো test চলল",
      "Pass / Fail / Blocked",
      "কোন bug open"
    ],
    tone: "green"
  },
  {
    icon: ChartColumn,
    title: "Metrics",
    lines: [
      "Pass শতাংশ",
      "open bug"
    ],
    bn: "সংখ্যা প্রতি প্রকল্পে আলাদা, এখানে শুধু format",
    tone: "blue"
  },
  {
    icon: Archive,
    title: "Lessons learned",
    bn: "সব artifact archive করা হয়",
    tone: "purple"
  }
];

export function Slide12() {
  const on = useOn();
  return (
    <Frame n={12} eyebrow="Phase 6" title={<>Testing <span className="hl">শেষ</span> করো</>} bn="Report, metrics, lessons learned">
      <Grid items={ITEMS} cols={3} />
      <Chip on={on(3)} tone="green">{"Report সাধারণত Test Lead বানায়, আর Junior QA data দেয়"}</Chip>
    </Frame>
  );
}
