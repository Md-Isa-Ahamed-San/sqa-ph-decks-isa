"use client";

import React from "react";
import { Layers, Box, LogIn } from "lucide-react";
import { Frame, Grid, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: Layers, title: "৪ Level", lines: ["Unit", "Integration", "System", "Acceptance"], tone: "blue" },
  { icon: Box, title: "৩ Box", lines: ["Black", "White", "Grey"], tone: "purple" },
  { icon: LogIn, title: "একটাই Login", lines: ["function", "API + database", "পুরো browser flow", "client sign-off"], tone: "green" },
];

export function Slide13() {
  return (
    <Frame n={13} zoom={1.7} eyebrow="Recap" title={<>আজ যা <span className="hl">দেখলাম</span></>} bn="একটাই Login দিয়ে পুরোটা">
      <Grid items={ITEMS} cols={3} auto />
    </Frame>
  );
}
