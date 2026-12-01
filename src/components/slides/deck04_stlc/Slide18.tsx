"use client";

import React from "react";

import { Frame, Sheet, Chip, useOn, type SheetRow } from "./shared";

const HEAD = ["REQ ID","REQUIREMENT","TEST CASES","STATUS","BUG"];
const ROWS: SheetRow[] = [
  {
    cells: [
      "REQ-L1",
      "Valid email + password-এ login",
      "TC_LOGIN_01",
      "Pass",
      "-"
    ],
    step: 1
  },
  {
    cells: [
      "REQ-L2",
      "ভুল password-এ error message",
      "TC_LOGIN_02, 03",
      "Pass",
      "-"
    ],
    step: 2
  },
  {
    cells: [
      "REQ-L3",
      "5 failed attempts-এ lock",
      "TC_LOGIN_05, 06",
      "Fail",
      "BUG-01"
    ],
    step: 3,
    tone: "red"
  }
];

export function Slide18() {
  const on = useOn();
  return (
    <Frame n={18} eyebrow="RTM" title={<>Requirement Traceability <span className="hl">Matrix</span></>} bn="কোন requirement-এর জন্য কোন test case, আর result কী">
      <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>{"RTM না থাকলে কোনো requirement test ছাড়াই থেকে যেতে পারে। (ID আর status এখানে উদাহরণ)"}</div>
      <Sheet head={HEAD} rows={ROWS} widths="1fr 2.4fr 1.6fr 1fr 1fr" mono={[0,2,3,4]} />
      <Chip on={on(4)} tone="orange">{"কোনো requirement-এর পাশে test case না থাকলে সেটা gap। তখন test case লিখে ভরতে হয়।"}</Chip>
    </Frame>
  );
}
