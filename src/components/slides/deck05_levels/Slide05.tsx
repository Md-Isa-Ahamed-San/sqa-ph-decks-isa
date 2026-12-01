"use client";

import React from "react";
import { UserPlus, LogIn, UserRound, Lock } from "lucide-react";
import { Chip, Frame, Lane, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: UserPlus, title: "Register", bn: "নতুন account", tone: "green" },
  { icon: LogIn, title: "Login", lines: ["rahim@test.com"], mono: ["Pass@123"], tone: "blue" },
  { icon: UserRound, title: "Profile", bn: "Profile page আসে", tone: "purple" },
  { icon: Lock, title: "ভুল ৫ বার", bn: "Account locked", tone: "red" },
];

export function Slide05() {
  const on = useOn();
  return (
    <Frame n={5} eyebrow="Level 3 · System" title={<>System: <span className="hl">পুরো app</span>, user-এর মতো</>} bn="QA-র মূল কাজ">
      <Lane items={ITEMS} />
      <Chip on={on(4)} tone="blue">Requirement-এ যা লেখা, app ঠিক তাই করছে কি না দেখি।</Chip>
    </Frame>
  );
}
