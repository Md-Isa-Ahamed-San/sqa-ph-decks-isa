"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import { CalendarCheck, Presentation, Repeat, Sunrise, Search } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const EVENTS: { i: LucideIcon; t: string; bn: string; time: string; c: string }[] = [
  { i: CalendarCheck, t: "Sprint Planning", bn: "কেন, কী, কীভাবে: তিনটা ঠিক হয়, আর Sprint Goal", time: "সর্বোচ্চ 8 ঘণ্টা", c: "card-purple" },
  { i: Sunrise, t: "Daily Scrum", bn: "Developers-দের meeting: Sprint Goal-এর দিকে কতটা এগোলাম, পরের 24 ঘণ্টায় কী করব", time: "15 মিনিট", c: "card-blue" },
  { i: Presentation, t: "Sprint Review", bn: "Stakeholder-দের সাথে product দেখা", time: "সর্বোচ্চ 4 ঘণ্টা", c: "card-green" },
  { i: Repeat, t: "Retrospective", bn: "নিজেদের কাজের ধরন দেখা", time: "সর্বোচ্চ 3 ঘণ্টা", c: "card-orange" },
];

export function Slide14() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Scrum events</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        The Sprint&apos;s <span className="hl">events</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>চারটা event, আর সাথে একটা চলমান কাজ — Review হলো product, Retro হলো team</div>

      <div style={{ margin: "auto 0", zoom: 1.3, display: "flex", flexDirection: "column", gap: "20px" }}>
        {/* Sprint timeline: markers sit above the matching card (4 equal columns) */}
        <div className="reveal d4" style={{ position: "relative", height: "60px", display: "flex", alignItems: "center" }}>
          <span className="bangla" style={{ position: "absolute", left: 0, top: 0, fontSize: "18px", color: "var(--cream-muted)" }}>Sprint শুরু</span>
          <span className="bangla" style={{ position: "absolute", right: 0, top: 0, fontSize: "18px", color: "var(--cream-muted)" }}>Sprint শেষ</span>
          <div style={{ position: "absolute", left: 0, right: 0, top: "38px", height: "6px", borderRadius: "3px", background: "var(--gray-line)" }} />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={stepCls(on(i + 1), "")} style={{ position: "absolute", left: `${12.5 + i * 25}%`, top: "28px", width: "26px", height: "26px", marginLeft: "-13px", borderRadius: "50%", background: "var(--accent)", border: "4px solid var(--bg-deep)" }} />
          ))}
          <div className={stepCls(on(2), "")} style={{ position: "absolute", left: "16%", width: "43%", top: "36px", display: "flex", justifyContent: "space-between" }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((d) => (
              <span key={d} style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--accent)", opacity: 0.7 }} />
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: "16px", alignItems: "stretch" }}>
          {EVENTS.map((e, i) => (
            <div key={e.t} className={stepCls(on(i + 1), `card ${e.c}`)} style={{ flex: 1, padding: "20px 20px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <IconBadge icon={e.i} size="lg" tone="accent" />
              <div className="card-title" style={{ fontSize: "26px", marginBottom: 0 }}>{e.t}</div>
              <div className="bangla" style={{ color: "var(--cream)", fontSize: "21px", flex: 1 }}>{e.bn}</div>
              <span className="tag bangla" style={{ alignSelf: "flex-start", fontSize: "18px", color: "var(--cream)" }}>{e.time}</span>
            </div>
          ))}
        </div>
        <div className="bangla reveal d5" style={{ color: "var(--cream-muted)", fontSize: "19px" }}>
          * এক মাসের sprint-এর সর্বোচ্চ সময়। ছোট sprint-এ আরও কম।
        </div>
        <div className={stepCls(on(5), "card card-purple")} style={{ display: "flex", gap: "16px", alignItems: "center", padding: "16px 22px", borderStyle: "dashed" }}>
          <IconBadge icon={Search} size="md" tone="purple" />
          <span className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>
            <b>Refinement</b>: backlog-এর কাজ পরিষ্কার করা। এটা একটা চলমান activity, আলাদা official event না।
          </span>
        </div>
      </div>
      <span className="page-num">14 / 22</span>
    </div>
  );
}
