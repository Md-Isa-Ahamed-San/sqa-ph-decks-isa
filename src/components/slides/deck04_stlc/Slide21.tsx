"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { Frame, stepCls } from "./shared";

const QA = [
  { q: "STLC কী?", a: "Testing-এর structured process, যার প্রতিটা phase-এর Entry criteria, Exit criteria আর Deliverable আছে।" },
  { q: "Entry আর Exit criteria কী?", a: "Entry হলো শুরুর আগে যা পূরণ হতে হবে। Exit হলো শেষ ধরার আগে যা পূরণ হতে হবে।" },
  { q: "Test Strategy আর Test Plan-এর পার্থক্য কী?", a: "Strategy উঁচু স্তরের। Plan একটা project বা release-এর বিস্তারিত।" },
  { q: "RTM কী?", a: "Requirement থেকে test case আর result পর্যন্ত যোগসূত্রের table।" },
];

export function Slide21() {
  const { currentStep, isExport } = useStep();
  const cur = isExport ? QA.length : currentStep;
  return (
    <Frame n={21} eyebrow="Interview" title={<>Junior QA <span className="hl">Interview</span> প্রশ্ন</>} bn="ধীরে ধীরে, এক এক করে">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "22px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {QA.map((x, i) => (
            <div key={x.q} className={stepCls(cur >= i + 1, `card ${cur === i + 1 ? "card-green" : ""}`)} style={{ padding: "16px 20px" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--orange)" }}>Q{i + 1} </span>
              <span className="bangla" style={{ fontSize: "22px", color: "var(--cream)" }}>{x.q}</span>
            </div>
          ))}
        </div>
        <div className="card card-green" style={{ padding: "26px 28px", display: "flex", flexDirection: "column", justifyContent: "center", minHeight: "380px" }}>
          {QA.map((x, i) => (
            <div key={x.q} className="bangla" style={{ display: cur === i + 1 || (isExport && i === QA.length - 1) ? "block" : "none", fontSize: "26px", color: "var(--cream)", lineHeight: 1.5 }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--orange)", marginBottom: "10px" }}>ANSWER · Q{i + 1}</div>
              {x.a}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}
