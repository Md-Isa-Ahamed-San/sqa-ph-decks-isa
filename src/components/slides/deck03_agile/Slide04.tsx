"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import { Handshake, MonitorCheck, RefreshCw, Users } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

const PAIRS: { i: LucideIcon; l: string; r: string; bn: string }[] = [
  { i: Users, l: "Individuals and interactions", r: "processes and tools", bn: "মানুষ আর কথাবার্তা আগে, process আর tool পরে" },
  { i: MonitorCheck, l: "Working software", r: "comprehensive documentation", bn: "চলমান software আগে, বিশাল documentation পরে" },
  { i: Handshake, l: "Customer collaboration", r: "contract negotiation", bn: "Customer-এর সাথে একসাথে কাজ, শুধু চুক্তি নিয়ে দরকষাকষি না" },
  { i: RefreshCw, l: "Responding to change", r: "following a plan", bn: "পরিবর্তন এলে মানিয়ে নাও, পুরোনো plan-এ আটকে থেকো না" },
];

export function Slide04() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Agile Manifesto · 2001, Snowbird, Utah</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        The Manifesto, <span className="hl">simply</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>চারটা জোড়া value: বাম পাশ বেশি গুরুত্বপূর্ণ, কিন্তু ডান পাশও দরকার</div>

      <div style={{ margin: "auto 0", zoom: 1.3, display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
          {PAIRS.map((p, i) => (
            <div key={p.l} className={stepCls(on(i + 1), "card card-green")} style={{ padding: "20px 22px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <IconBadge icon={p.i} size="lg" tone="accent" />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "26px", color: "var(--cream)" }}>{p.l}</div>
                <div className="bangla" style={{ color: "var(--cream)", margin: "6px 0 10px", fontSize: "21px" }}>{p.bn}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--cream-muted)" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--green)" }}>over </span>
                  {p.r}
                  <span className="bangla" style={{ fontSize: "18px" }}> — এটাও দরকার</span>
                </div>
                <div style={{ display: "flex", gap: "6px", marginTop: "12px", height: "12px" }}>
                  <div style={{ flex: on(i + 1) ? 7 : 0, background: "var(--green)", borderRadius: "6px", transition: "flex 1s var(--ease-out-expo)" }} />
                  <div style={{ flex: on(i + 1) ? 3 : 0, background: "var(--cream-dim)", borderRadius: "6px", transition: "flex 1s var(--ease-out-expo)" }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className={stepCls(on(4), "card card-orange")} style={{ padding: "16px 24px" }}>
          <span className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>
            Agile মানে documentation নেই? <b>না।</b> Planning নেই? <b>তাও না।</b> Mim এখনো test case আর bug report লেখে; plan হয় ছোট cycle-এ, বারবার।
          </span>
        </div>
      </div>
      <span className="page-num">04 / 22</span>
    </div>
  );
}
