"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import { Bomb, FileText, Laptop, Search } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon, IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const MONTHS: { m: string; t: string; c: string; i: LucideIcon }[] = [
  { m: "Month 1", t: "Requirements", c: "card-purple", i: FileText },
  { m: "Month 2", t: "Developers build", c: "card-blue", i: Laptop },
  { m: "Month 3", t: "Developers build", c: "card-blue", i: Laptop },
  { m: "Month 4", t: "Developers build", c: "card-blue", i: Laptop },
];

export function Slide02() {
  const { currentStep, isExport } = useStep();
  const hit = isExport || currentStep >= 1;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Mim&apos;s story · The old way</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        The old way: <span className="hl-red">Waterfall</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>QA প্রথমবার Login দেখে পাঁচ মাস পরে</div>

      <div style={{ margin: "auto 0", zoom: 1.6, display: "flex", flexDirection: "column", gap: "30px" }}>
        <div className="reveal d4" style={{ display: "flex", gap: "14px", alignItems: "stretch" }}>
          {MONTHS.map((x) => (
            <div key={x.m} className={`card ${x.c}`} style={{ flex: 1, padding: "18px 18px" }}>
              <div style={{ marginBottom: "10px" }}><IconBadge icon={x.i} size="md" tone="accent" /></div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)" }}>{x.m}</div>
              <div className="card-title" style={{ fontSize: "24px", marginTop: "4px", marginBottom: 0 }}>{x.t}</div>
            </div>
          ))}
          <div className={`card ${hit ? "card-red" : ""}`} style={{ flex: 1, padding: "18px 18px", transition: "background .5s, border-color .5s", opacity: hit ? 1 : 0.55 }}>
            <div style={{ marginBottom: "10px" }}><IconBadge icon={hit ? Bomb : Search} size="md" tone={hit ? "red" : "muted"} /></div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)" }}>Month 5</div>
            <div className="card-title" style={{ fontSize: "24px", marginTop: "4px", marginBottom: 0 }}>QA sees Login</div>
          </div>
        </div>

        <div className={stepCls(hit, "card card-red")} style={{ display: "flex", gap: "24px", alignItems: "center", padding: "22px 24px" }}>
          <div style={{ flex: 1 }}>
            <div className="card-title" style={{ fontSize: "26px" }}>Lockout bug found in Month 5</div>
            <div className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>
              ৫ বার ভুল password দিলে account lock হয়, এমনকি সঠিক user{" "}
              <span style={{ fontFamily: "var(--font-mono)", color: "var(--orange)" }}>rahim@test.com</span>-ও আর ঢুকতে পারে না। Unlock করার কোনো উপায়ই নেই।
            </div>
          </div>
          <div style={{ width: "300px" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)", marginBottom: "8px" }}>COST TO FIX</div>
            <div style={{ height: "20px", borderRadius: "10px", background: "var(--gray-line)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: hit ? "100%" : "0%", background: "var(--red)", transition: "width 1.2s var(--ease-out-expo)" }} />
            </div>
            <div className="bangla" style={{ fontSize: "20px", color: "var(--cream)", marginTop: "8px" }}>পুরো flow নতুন করে design করতে হবে</div>
          </div>
        </div>
      </div>
      <span className="page-num">02 / 22</span>
    </div>
  );
}
