"use client";

import React from "react";
import { Chip, Frame, Sheet, stepCls, useOn } from "./shared";

const CODE = [
  "function login(creds, failedAttempts) {",
  '  if (failedAttempts >= 5) return "LOCKED";',
  '  if (!isValid(creds))     return "INVALID";',
  '  return "SUCCESS";',
  "}",
];

export function Slide09() {
  const on = useOn();
  return (
    <Frame n={9} zoom={1.15} eyebrow="Box 2 · White" title={<>White box: <span className="hl">code পড়ে</span> test</>} bn="মূলত developer করে">
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "18px" }}>
        <div className={stepCls(on(1), "card")} style={{ padding: "20px 22px", fontFamily: "var(--font-mono)", fontSize: "26px", color: "var(--orange)", lineHeight: 1.7, whiteSpace: "pre" }}>
          {CODE.join("\n")}
        </div>
        <Sheet
          head={["TEST", "INPUT", "EXPECTED"]}
          widths="0.4fr 2fr 1fr"
          mono={[0, 2]}
          rows={[
            { cells: ["T1", "পাঁচবার ভুল", "LOCKED"], step: 2 },
            { cells: ["T2", "ভুল password", "INVALID"], step: 2 },
            { cells: ["T3", "সঠিক password", "SUCCESS"], step: 2 },
          ]}
        />
      </div>
      <Chip on={on(3)} tone="orange">তিন test-এ code-এর প্রতিটা line আর দুই if-এর দুই দিকই চলল। একে বলে coverage। 100% মানে bug নেই, এমন না।</Chip>
    </Frame>
  );
}
