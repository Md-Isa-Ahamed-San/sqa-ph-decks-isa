"use client";

import React from "react";
import { MonitorSmartphone, Database, CheckCheck } from "lucide-react";
import { Chip, Frame, Grid, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: MonitorSmartphone, title: "UI-তে action", bn: "৫ বার ভুল password দিলাম", tone: "blue" },
  { icon: Database, title: "Database check", mono: ["failed_attempts = 5"], bn: "ভেতরে ঠিকমতো লেখা হলো কি না", tone: "purple" },
  { icon: CheckCheck, title: "মিলিয়ে দেখি", bn: "Screen আর database একই কথা বলছে কি না", tone: "green" },
];

export function Slide10() {
  const on = useOn();
  return (
    <Frame n={10} zoom={1.6} eyebrow="Box 3 · Grey" title={<>Grey box: <span className="hl">UI + ভেতরের একটু</span></>} bn="Screen আর database মেলাই">
      <Grid items={ITEMS} cols={3} />
      <Chip on={on(3)} tone="orange">শুধু Postman ব্যবহার করলেই grey box না। কতটুকু ভেতর জানি, সেটাই আসল।</Chip>
    </Frame>
  );
}
