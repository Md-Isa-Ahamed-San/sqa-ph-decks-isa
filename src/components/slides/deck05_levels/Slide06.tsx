"use client";

import React from "react";
import { Wrench, Handshake } from "lucide-react";
import { Chip, Frame, Grid, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: Wrench, title: "System test", bn: "ঠিকমতো বানানো হয়েছে?", lines: ["QA দেখে"], tone: "blue", step: 1 },
  { icon: Handshake, title: "Acceptance (UAT)", bn: "এটাই কি চেয়েছিলাম?", lines: ["Client নিজে দেখে, তারপর sign-off"], tone: "green", step: 2 },
];

export function Slide06() {
  const on = useOn();
  return (
    <Frame n={6} eyebrow="Level 4 · Acceptance" title={<>Acceptance: <span className="hl">এটাই কি চেয়েছিলাম?</span></>} bn="Client নিজে দেখে, তারপর sign-off">
      <Grid items={ITEMS} cols={2} />
      <div style={{ display: "flex", gap: "18px" }}>
        <div style={{ flex: 1 }}><Chip on={on(3)} tone="red">Requirement-এ ছিল আর ভাঙা = bug</Chip></div>
        <div style={{ flex: 1 }}><Chip on={on(3)} tone="orange">Requirement-এ ছিল না, নতুন চাওয়া = change request</Chip></div>
      </div>
    </Frame>
  );
}
