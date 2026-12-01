"use client";

import React from "react";
import { Route, DoorOpen, ClipboardList, Link2 } from "lucide-react";
import { Frame, Grid, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: Route,
    title: "৬টা phase",
    lines: [
      "Requirement Analysis, Test Planning",
      "Test Case Development, Environment Setup",
      "Execution, Closure"
    ],
    tone: "purple"
  },
  {
    icon: DoorOpen,
    title: "প্রতিটা phase-এ",
    lines: [
      "Entry criteria",
      "Exit criteria",
      "Deliverable"
    ],
    tone: "green"
  },
  {
    icon: ClipboardList,
    title: "Test Plan",
    lines: [
      "Objective, Scope, Approach, Environment",
      "Test data, Roles, Entry/Exit",
      "Risks, Deliverables, Estimate"
    ],
    tone: "blue"
  },
  {
    icon: Link2,
    title: "RTM",
    bn: "প্রতিটা requirement-এর জন্য test case আছে কি না",
    tone: "orange"
  }
];

export function Slide23() {
  return (
    <Frame n={23} eyebrow="Recap" title={<>আজ যা <span className="hl">দেখলাম</span></>} bn="একটাই Login feature দিয়ে পুরোটা">
      <Grid items={ITEMS} cols={2} auto />

    </Frame>
  );
}
