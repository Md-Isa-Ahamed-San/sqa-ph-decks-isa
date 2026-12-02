"use client";

import React from "react";
import { Gauge, MousePointerClick, ShieldCheck, MonitorSmartphone } from "lucide-react";
import { Chip, Frame, Grid, useOn, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  { icon: Gauge, title: "Performance", bn: "Load = যত user expect করি · Stress = তার চেয়ে অনেক বেশি", lines: ["অনেক user একসাথে এলে কত দ্রুত?"], tone: "orange" },
  { icon: MousePointerClick, title: "Usability", lines: ["Forgot password link কি নিজে খুঁজে পায়?"], tone: "green" },
  { icon: ShieldCheck, title: "Security", lines: ["৫ বার ভুলে lock? Password masked?"], tone: "red" },
  { icon: MonitorSmartphone, title: "Compatibility", lines: ["Chrome, Firefox, mobile, সব জায়গায়?"], tone: "blue" },
];

export function Slide03() {
  const on = useOn();
  return (
    <Frame n={3} zoom={1.25} eyebrow="Non-functional" title={<><span className="hl">কত ভালো</span> করে, ৪টা প্রশ্ন</>} bn="প্রতিটা type-এর একটাই কাজ">
      <Grid items={ITEMS} cols={2} />
      <Chip on={on(1)} tone="orange">৫টা tab খোলা load test না, tool দিয়ে অনেক user বানাতে হয়।</Chip>
    </Frame>
  );
}
