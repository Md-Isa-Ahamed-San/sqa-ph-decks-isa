"use client";

import React from "react";
import { LogIn, CircleAlert, Lock } from "lucide-react";
import { Chip, Frame, Grid, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: LogIn, title: "সঠিক email + password", mono: ["→ Profile page"], tone: "green" },
  { icon: CircleAlert, title: "ভুল password", mono: ["→ error message"], tone: "orange" },
  { icon: Lock, title: "৫ বার ভুল", mono: ["→ account locked"], tone: "red" },
];

export function Slide08() {
  const on = useOn();
  return (
    <Frame n={8} zoom={1.6} eyebrow="Box 1 · Black" title={<>Black box: <span className="hl">শুধু screen</span> দেখি</>} bn="User-ও code দেখে না">
      <Grid items={ITEMS} cols={3} />
      <Chip on={on(3)} tone="blue">System আর Acceptance-এ বেশিরভাগ black box। Programming না জানলেও চলে।</Chip>
    </Frame>
  );
}
