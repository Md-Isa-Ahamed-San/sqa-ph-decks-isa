"use client";

import React from "react";
import { Frame, Rows, type RowItem } from "./shared";

const ROWS: RowItem[] = [
  { text: "নতুন build: app খোলে, login হয়, logout হয়", tag: "Smoke", tone: "blue", step: 1 },
  { text: "ভুল password Wrong@999 → error আসে কি না", tag: "Functional", tone: "green", step: 2 },
  { text: "Login খুলতে ২৫ সেকেন্ড", tag: "Performance", tone: "orange", step: 3 },
  { text: "Safari mobile-এ login", tag: "Compatibility", tone: "purple", step: 4 },
  { text: "Forgot password link সহজে খুঁজে পাওয়া যায়?", tag: "Usability", tone: "green", step: 5 },
];

export function Slide09() {
  return (
    <Frame n={9} zoom={1.45} eyebrow="চর্চা ১/২" title={<>কোন check, কোন <span className="hl">type</span>?</>} bn="Login app-এর ৫টা check">
      <Rows items={ROWS} />
    </Frame>
  );
}
