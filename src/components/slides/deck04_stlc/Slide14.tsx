"use client";

import React from "react";
import { DoorOpen, DoorClosed } from "lucide-react";
import { Frame, Grid, Chip, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: DoorOpen,
    title: "Entry criteria",
    lines: [
      "Requirement clarified (lock-এর rule-সহ)",
      "Test case review হয়েছে",
      "Staging-এ build deployed",
      "rahim@test.com / Pass@123 আছে"
    ],
    tone: "green"
  },
  {
    icon: DoorClosed,
    title: "Exit criteria",
    lines: [
      "সব planned test case চালানো হয়েছে",
      "প্রতিটা Fail-এর bug logged",
      "কোনো Critical bug open নেই",
      "Summary Report ready"
    ],
    bn: "Critical bug-এর threshold team ঠিক করে",
    tone: "blue"
  }
];

export function Slide14() {
  const on = useOn();
  return (
    <Frame n={14} eyebrow="Login, Execution phase" title={<>Login-এর <span className="hl">Entry / Exit</span></>} bn="মাপা যায় এমন condition">
      <Grid items={ITEMS} cols={2} />
      <Chip on={on(2)} tone="orange">{"\"যথেষ্ট test হয়েছে\" না, মাপা যায় এমন condition লিখতে হয়"}</Chip>
    </Frame>
  );
}
