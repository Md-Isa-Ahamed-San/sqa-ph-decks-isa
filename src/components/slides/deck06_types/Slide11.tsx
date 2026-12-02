"use client";

import React from "react";
import { CircleCheck, Hammer, Compass, Bot } from "lucide-react";
import { Chip, Frame, Grid, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: CircleCheck, title: "কাজ করে? কত ভালো?", lines: ["Functional", "Non-functional: চার ধরন"], tone: "green" },
  { icon: Hammer, title: "Build আর fix ঠিক?", lines: ["Smoke · Sanity", "Retesting · Regression"], tone: "blue" },
  { icon: Compass, title: "অজানা bug?", lines: ["Exploratory"], tone: "purple" },
  { icon: Bot, title: "কে চালাবে?", lines: ["বারবারের কাজ: Automation", "বিচারের কাজ: Manual"], tone: "orange" },
];

export function Slide11() {
  return (
    <Frame n={11} zoom={1.25} eyebrow="Recap" title={<>Testing Type = <span className="hl">প্রশ্ন</span></>} bn="একটাই Login, অনেক প্রশ্ন">
      <Grid items={ITEMS} cols={2} auto />
      <Chip on tone="purple">Level বলে কোথায়, Type বলে কী ধরনের।</Chip>
    </Frame>
  );
}
