"use client";

import React from "react";
import { Bug, Wrench, RotateCcw, ListChecks } from "lucide-react";
import { Chip, Frame, Lane, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: Bug, title: "Bug পাওয়া গেল", lines: ["BUG-101"], bn: "৫ বার ভুলেও lock হয়নি", tone: "red" },
  { icon: Wrench, title: "Fix", bn: "নতুন build আসে", tone: "orange" },
  { icon: RotateCcw, title: "Retest", lines: ["একই steps, একই data"], mono: ["Wrong@999 × ৫"], tone: "blue" },
  { icon: ListChecks, title: "Regression", lines: ["valid login · logout", "Forgot password · অন্য user"], tone: "green" },
];

export function Slide05() {
  const on = useOn();
  return (
    <Frame n={5} eyebrow="Fix-এর পর" title={<><span className="hl">Retest</span> bug দেখে, <span className="hl">Regression</span> বাকি সব</>} bn="দুটোই করতে হয়">
      <Lane items={ITEMS} />
      <Chip on={on(4)} tone="blue">Retest-এ bug report-এর একই steps আর data use করো।</Chip>
    </Frame>
  );
}
