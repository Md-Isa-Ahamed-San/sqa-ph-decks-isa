"use client";

import React from "react";
import { Check, ClipboardList, X } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const ITEMS = [
  "Code reviewed",
  "Unit tests pass",
  "All AC tested by QA",
  "No open Critical or High bugs",
  "Login regression passed",
  "Deployed to staging",
];
const FAIL_INDEX = 3;

export function Slide10() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  const fail = on(1);
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Scrum&apos;s official commitment</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        Definition of <span className="hl">Done</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>এক team-এর DoD-এর উদাহরণ — প্রতিটা team নিজের মতো লেখে</div>

      <div style={{ margin: "auto 0", zoom: 1.25, display: "flex", gap: "20px", alignItems: "stretch" }}>
        <div className="card card-blue" style={{ flex: 1.1, padding: "22px 24px" }}>
          <div className="card-title" style={{ fontSize: "26px", display: "flex", alignItems: "center", gap: "10px" }}><Icon icon={ClipboardList} size="md" tone="blue" /> One example team&apos;s DoD</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
            {ITEMS.map((t, i) => {
              const bad = fail && i === FAIL_INDEX;
              return (
                <div key={t} className={`card reveal d${i + 4}`} style={{ padding: "9px 14px", display: "flex", gap: "14px", alignItems: "center", borderColor: bad ? "var(--red)" : undefined, background: bad ? "var(--red-bg)" : undefined, transition: "background .5s, border-color .5s" }}>
                  <Icon icon={bad ? X : Check} size="md" tone={bad ? "red" : "accent"} />
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "22px", color: "var(--cream)" }}>{t}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "18px" }}>
          <div className={stepCls(fail, "card card-red")} style={{ padding: "22px 24px" }}>
            <div className="card-title" style={{ fontSize: "26px" }}>LGN-12 · lockout কাজ করল, কিন্তু…</div>
            <div className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>
              একটা <b>High bug</b> খোলা ছিল: lock message-এ ভুল text। তাই story DoD পাস করল না → Increment-এ ঢুকবে না → <b>Product Backlog-এ ফিরে যাবে।</b>
            </div>
          </div>
          <div className={stepCls(on(2), "card card-green")} style={{ padding: "22px 24px", display: "flex", gap: "20px" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--green)" }}>ACCEPTANCE CRITERIA</div>
              <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>প্রতিটা story-র <b>নিজের</b></div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--green)" }}>DEFINITION OF DONE</div>
              <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>সব story-র জন্য <b>এক</b></div>
            </div>
          </div>
        </div>
      </div>
      <span className="page-num">10 / 22</span>
    </div>
  );
}
