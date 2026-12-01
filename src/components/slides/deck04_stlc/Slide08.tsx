"use client";

import React from "react";
import { Target, Globe, Users, DoorOpen } from "lucide-react";
import { Frame, Lane, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: Target,
    title: "Scope",
    lines: [
      "In: valid/invalid login, 5-attempt lock",
      "Out: password reset"
    ],
    bn: "কী test হবে, কী হবে না",
    tone: "green"
  },
  {
    icon: Globe,
    title: "Approach",
    lines: [
      "Manual functional testing",
      "Chrome + Firefox"
    ],
    tone: "blue"
  },
  {
    icon: Users,
    title: "Resource, schedule, risk",
    bn: "কে করবে, কখন, কী ঝুঁকি",
    tone: "orange"
  },
  {
    icon: DoorOpen,
    title: "Entry/Exit + estimation",
    bn: "শর্ত আর সময়ের আন্দাজ",
    tone: "purple"
  }
];

export function Slide08() {
  return (
    <Frame n={8} eyebrow="Phase 2" title={<>কী, কীভাবে, কে, <span className="hl">কখন</span> ঠিক করো</>} bn="সব একটা Test Plan-এ লেখা হয়">
      <Lane items={ITEMS} />

    </Frame>
  );
}
