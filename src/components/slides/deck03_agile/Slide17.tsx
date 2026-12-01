"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import { CalendarCheck, Presentation, Repeat, Search, Sunrise } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const ROWS: { i: LucideIcon; t: string; bn: string; c: string }[] = [
  { i: Search, t: "Refinement", bn: "Testability-র প্রশ্ন করে আর AC লিখতে সাহায্য করে", c: "card-purple" },
  { i: CalendarCheck, t: "Planning", bn: "Testing-এর effort ঠিক করে, task যোগ করে: Design test cases, Prepare test data (rahim@test.com আর একটা locked user)", c: "card-blue" },
  { i: Sunrise, t: "Daily Scrum", bn: "“গতকাল AC1 থেকে AC3 test করেছি। BUG-45 পেয়েছি, পঞ্চম ভুল চেষ্টায় lock হচ্ছে না। আজ retest করব। Blocker: staging-এর email service বন্ধ।”", c: "card-green" },
  { i: Presentation, t: "Review", bn: "কী verify হয়েছে সেটা বলে", c: "card-orange" },
  { i: Repeat, t: "Retrospective", bn: "Quality-র তথ্য আনে, যেমন কোন story দেরিতে এল", c: "card-red" },
];

export function Slide17() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">QA in every event</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        <span className="hl">Mim</span> in every event
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>QA শুধু শেষে test করে না, প্রতিটা event-এ তার কাজ আছে</div>

      <div style={{ margin: "auto 0", zoom: 1.1, display: "flex", flexDirection: "column", gap: "14px" }}>
        {ROWS.map((r, i) => (
          <div key={r.t} className={stepCls(on(i + 1), `card ${r.c}`)} style={{ display: "flex", gap: "20px", alignItems: "center", padding: "14px 22px" }}>
            <IconBadge icon={r.i} size="lg" tone="accent" />
            <div className="card-title" style={{ fontSize: "26px", width: "200px", marginBottom: 0 }}>{r.t}</div>
            <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px", flex: 1 }}>{r.bn}</div>
          </div>
        ))}
      </div>
      <span className="page-num">17 / 22</span>
    </div>
  );
}
