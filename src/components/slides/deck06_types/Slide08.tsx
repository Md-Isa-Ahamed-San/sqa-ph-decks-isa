"use client";

import React from "react";
import { Chip, Frame, Rows, useOn, type RowItem } from "./shared";

const ROWS: RowItem[] = [
  { text: "সঠিক login", sub: "প্রতি build-এ লাগে", tag: "Automate", tone: "green", step: 1 },
  { text: "ভুল password → error", sub: "stable, repeatable", tag: "Automate", tone: "green", step: 2 },
  { text: "৫ বার ভুলে lock", sub: "test-এর পর account reset করতে হবে", tag: "Automate", tone: "green", step: 3 },
  { text: "Error message পরিষ্কার কি না", sub: "মানুষের judgment লাগে", tag: "Manual", tone: "orange", step: 4 },
  { text: "অদ্ভুত input নিয়ে ঘোরা", sub: "exploratory", tag: "Manual", tone: "orange", step: 5 },
  { text: "Login with Google", sub: "এখনো তৈরি হচ্ছে, stable হলে automate", tag: "Manual", tone: "orange", step: 6 },
];

export function Slide08() {
  const on = useOn();
  return (
    <Frame n={8} zoom={1.0} eyebrow="কোনটা কোথায়" title={<>Login-এর <span className="hl">৬টা test</span>, কোনটা কোথায়</>} bn="বারবার আর stable হলে automate">
      <Rows items={ROWS} />
      <Chip on={on(6)} tone="red">Flaky test (কখনো pass, কখনো fail) ফেলে রেখো না।</Chip>
    </Frame>
  );
}
