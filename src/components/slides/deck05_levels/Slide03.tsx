"use client";

import React from "react";
import { Chip, Frame, Sheet, stepCls, useOn } from "./shared";

export function Slide03() {
  const on = useOn();
  return (
    <Frame n={3} zoom={1.25} eyebrow="Level 1 · Unit" title={<>Unit: <span className="hl">একটা function</span> আলাদা করে</>} bn="বাকি app লাগে না">
      <div className={stepCls(on(1), "card")} style={{ padding: "20px 26px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "26px", color: "var(--orange)" }}>validatePassword(password)</div>
        <div className="bangla" style={{ fontSize: "23px", color: "var(--cream)", marginTop: "8px" }}>
          Rule: কমপক্ষে ৮ character, একটা বড় হাতের অক্ষর, একটা number, একটা special character
        </div>
      </div>
      <Sheet
        head={["INPUT", "RESULT", "কেন"]}
        widths="1fr 0.7fr 1.6fr"
        mono={[0, 1]}
        rows={[
          { cells: ["Pass@123", "true", "সব rule মানে"], step: 2, tone: "green" },
          { cells: ["pass@123", "false", "বড় হাতের অক্ষর নেই"], step: 2, tone: "red" },
          { cells: ["Pass@12", "false", "মাত্র ৭ character"], step: 2, tone: "red" },
          { cells: ["(খালি)", "false", "কিছুই দেওয়া হয়নি"], step: 2, tone: "red" },
        ]}
      />
      <Chip on={on(3)} tone="orange">Unit test pass মানে পুরো app ঠিক, এমন না। সাধারণত developer লেখে।</Chip>
    </Frame>
  );
}
