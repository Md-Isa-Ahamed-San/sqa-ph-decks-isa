"use client";

import React from "react";
import { Chip, Frame, useOn } from "./shared";

const FIELDS = [
  { k: "Title", v: "5 ভুল password-এর পরও account lock হচ্ছে না", step: 1 },
  { k: "Steps", v: "rahim@test.com + ভুল password ৫ বার → ৬ষ্ঠবার Pass@123 দিলে", step: 2 },
  { k: "Expected", v: "Account locked message", step: 3 },
  { k: "Actual", v: "Dashboard খুলে যায়", step: 4 },
];

export function Slide17() {
  const on = useOn();
  return (
    <Frame n={17} eyebrow="Deliverable example" title={<>একটা <span className="hl">Bug Report</span></>} bn="TC_LOGIN_05 Fail হওয়ার পর">
      <div className="card" style={{ padding: "24px 28px", fontFamily: "var(--font-mono)" }}>
        {FIELDS.map((f) => (
          <div key={f.k} className={`sd-step${on(f.step) ? " sd-on" : ""}`} style={{ display: "flex", gap: "20px", padding: "12px 0", borderBottom: "1px solid var(--gray-line)" }}>
            <div style={{ width: "150px", fontSize: "20px", color: f.k === "Actual" ? "var(--red)" : "var(--orange)" }}>{f.k}:</div>
            <div className="bangla" style={{ flex: 1, fontSize: "23px", color: "var(--cream)" }}>{f.v}</div>
          </div>
        ))}
      </div>
      <Chip on={on(4)} tone="red">Steps ছাড়া bug report দিলে Dev reproduce করতে পারে না, আর &quot;cannot reproduce&quot; বলে ফেরত দেয়।</Chip>
    </Frame>
  );
}
