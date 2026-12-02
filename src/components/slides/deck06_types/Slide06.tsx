"use client";

import React from "react";
import { Target, Timer, NotebookPen } from "lucide-react";
import { Chip, Frame, Grid, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: Target, title: "Charter", bn: "এক লাইনের লক্ষ্য", lines: ["অদ্ভুত input দিয়ে Login দেখব"], tone: "blue" },
  { icon: Timer, title: "Time box", bn: "সময় বেঁধে দিই", lines: ["যেমন ৩০ মিনিট"], tone: "orange" },
  { icon: NotebookPen, title: "Notes", bn: "যা করলাম, যা দেখলাম", lines: ["নইলে bug আবার দেখানো যায় না"], tone: "green" },
];

export function Slide06() {
  const on = useOn();
  return (
    <Frame n={6} zoom={1.5} eyebrow="Exploratory" title={<>Exploratory = <span className="hl">plan করে ঘুরে দেখা</span></>} bn="যা খুশি click না">
      <Grid items={ITEMS} cols={3} />
      <div style={{ display: "flex", gap: "18px" }}>
        <div style={{ flex: 1 }}><Chip on={on(3)} tone="orange">Email-এর শেষে space · uppercase email</Chip></div>
        <div style={{ flex: 1 }}><Chip on={on(3)} tone="blue">Requirement-এ না থাকলে bug না, BA বা PO-কে question।</Chip></div>
      </div>
    </Frame>
  );
}
