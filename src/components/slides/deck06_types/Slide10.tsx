"use client";

import React from "react";
import { Frame, Rows, type RowItem } from "./shared";

const ROWS: RowItem[] = [
  { text: "৫ বার ভুলে lock, password masked কি না", tag: "Security", tone: "red", step: 1 },
  { text: "Lock-এর fix এলো, শুধু ওই fix দ্রুত দেখি", tag: "Sanity", tone: "blue", step: 2 },
  { text: "BUG-101-এর একই steps আবার", tag: "Retesting", tone: "orange", step: 3 },
  { text: "Fix-এর পর valid login, logout, Forgot password", tag: "Regression", tone: "green", step: 4 },
  { text: "Email-এ space আর uppercase letter নিয়ে ঘোরা", tag: "Exploratory", tone: "purple", step: 5 },
];

export function Slide10() {
  return (
    <Frame n={10} zoom={1.45} eyebrow="চর্চা ২/২" title={<>কোন check, কোন <span className="hl">type</span>?</>} bn="একটাই Login, আলাদা প্রশ্ন">
      <Rows items={ROWS} />
    </Frame>
  );
}
