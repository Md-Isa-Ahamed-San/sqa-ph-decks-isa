"use client";

import React from "react";
import { TriangleAlert, ShieldCheck, RefreshCw, FileCheck } from "lucide-react";
import { Frame, Grid, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: TriangleAlert,
    title: "Blocked, Fail না",
    bn: "environment down হলে test case Blocked; এটা app-এর bug না",
    tone: "orange"
  },
  {
    icon: ShieldCheck,
    title: "চুপচাপ শুরু না",
    bn: "Entry criteria না মিললে ঝুঁকি লিখে জানাও; সিদ্ধান্ত নেবে Lead বা Manager",
    tone: "red"
  },
  {
    icon: RefreshCw,
    title: "Test case আর RTM update",
    bn: "Requirement বদলালে; পুরনো RTM ভুল আত্মবিশ্বাস দেয়",
    tone: "blue"
  },
  {
    icon: FileCheck,
    title: "Summary Report-এ সৎ থাকো",
    bn: "ব্যর্থতা লুকিও না; কোন build-এ test হয়েছে সেটাও লেখো",
    tone: "green"
  }
];

export function Slide22() {
  return (
    <Frame n={22} eyebrow="Key rules" title={<>চারটা rule <span className="hl">মনে রাখো</span></>} bn="কাজের সময় এগুলো কাজে লাগবে">
      <Grid items={ITEMS} cols={2} />

    </Frame>
  );
}
