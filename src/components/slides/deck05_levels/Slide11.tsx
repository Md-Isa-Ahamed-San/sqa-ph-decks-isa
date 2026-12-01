"use client";

import React from "react";
import { Chip, Frame, Sheet, useOn } from "./shared";

export function Slide11() {
  const on = useOn();
  return (
    <Frame n={11} zoom={1.3} eyebrow="Level × Box" title={<>Level আর Box <span className="hl">একসাথে</span></>} bn="সাধারণ প্রবণতা, কড়া নিয়ম না">
      <Sheet
        head={["LEVEL", "সাধারণত কে", "সাধারণত Box"]}
        widths="1.2fr 1fr 1fr"
        rows={[
          { cells: ["Unit", "Developer", "White"], step: 1 },
          { cells: ["Integration", "Developer + QA", "Grey"], step: 2 },
          { cells: ["System", "QA", "Black"], step: 3 },
          { cells: ["Acceptance", "Client", "Black"], step: 4 },
        ]}
      />
      <Chip on={on(4)} tone="blue">ছোট scope হলে ভেতরের দিকে, বড় scope হলে user-এর চোখে।</Chip>
    </Frame>
  );
}
