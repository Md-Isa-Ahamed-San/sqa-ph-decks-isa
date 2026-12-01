"use client";

import React from "react";
import { Layers, Puzzle, GitPullRequest, Tag } from "lucide-react";
import { Frame, Grid, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: Layers, title: "Level আর Box আলাদা", bn: "Level = কত বড় অংশ। Box = ভেতর কতটুকু দেখছি", tone: "blue" },
  { icon: Puzzle, title: "Unit pass ≠ app ঠিক", bn: "জোড়ার সমস্যা থাকতে পারে", tone: "orange" },
  { icon: GitPullRequest, title: "Bug বনাম change request", bn: "Requirement-এ ছিল আর ভাঙা = bug। ছিল না = change request", tone: "red" },
  { icon: Tag, title: "Type আলাদা", bn: "Performance, security, regression এগুলো Level না, Type", tone: "purple" },
];

export function Slide12() {
  return (
    <Frame n={12} eyebrow="Key rules" title={<>চারটা rule <span className="hl">মনে রাখো</span></>} bn="কাজের সময় কাজে লাগবে">
      <Grid items={ITEMS} cols={2} />
    </Frame>
  );
}
