"use client";

import React from "react";
import { Archive, ClipboardList, FileCheck, FileSearch, Play, Route, Server } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Frame, Icon, stepCls, useOn } from "./shared";

const W = 1720;
const H = 630;
const CX = W / 2;
const CY = H / 2;
const R = 232;
const NODE = 100;
const C = 2 * Math.PI * R;

const PHASES: { icon: LucideIcon; name: string; what: string }[] = [
  { icon: FileSearch, name: "Requirement Analysis", what: "requirement পড়ে প্রশ্ন লেখা" },
  { icon: ClipboardList, name: "Test Planning", what: "কী, কীভাবে, কে, কখন ঠিক করা" },
  { icon: FileCheck, name: "Test Case Development", what: "test case আর test data লেখা" },
  { icon: Server, name: "Test Environment Setup", what: "test করার জায়গা ready করা" },
  { icon: Play, name: "Test Execution", what: "test চালানো, bug log করা" },
  { icon: Archive, name: "Test Closure", what: "testing শেষ করা, Summary Report" },
];

export function Slide05() {
  const on = useOn();
  const reached = PHASES.filter((_, i) => on(i + 1)).length;
  // progress arc runs clockwise from 12 o'clock to the node just revealed (nodes sit at 30°, 90°, 150° ...)
  const progress = reached === 0 ? 0 : (30 + 60 * (reached - 1)) / 360;

  return (
    <Frame n={5} zoom={1} eyebrow="The 6 phases" title={<>সবচেয়ে common <span className="hl">৬টা phase</span></>} bn="ঘড়ির কাঁটার দিকে, এক এক করে">
      <div style={{ position: "relative", width: `${W}px`, maxWidth: "100%", height: `${H}px`, margin: "0 auto" }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }} fill="none" aria-hidden="true">
          <circle cx={CX} cy={CY} r={R} stroke="var(--gray-line)" strokeWidth="4" strokeDasharray="4 10" />
          <circle
            cx={CX}
            cy={CY}
            r={R}
            stroke="var(--accent)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
            transform={`rotate(-90 ${CX} ${CY})`}
            style={{ transition: "stroke-dashoffset .9s var(--ease-out-expo)" }}
          />
        </svg>

        <div
          style={{
            position: "absolute", left: CX - 88, top: CY - 88, width: 176, height: 176, borderRadius: "50%",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            background: "var(--bg-card)", border: "2px solid rgba(var(--accent-rgb), 0.4)",
          }}
        >
          <Icon icon={Route} size="lg" tone="accent" />
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "36px", color: "var(--cream)" }}>STLC</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)" }}>Lifecycle</div>
        </div>

        {PHASES.map((p, i) => {
          const deg = 30 + 60 * i;
          const rad = (deg * Math.PI) / 180;
          const x = CX + R * Math.sin(rad);
          const y = CY - R * Math.cos(rad);
          const right = i < 3;
          const show = on(i + 1);
          return (
            <div key={p.name} className={stepCls(show, "")} style={{ position: "absolute", left: 0, top: 0 }}>
              <div
                style={{
                  position: "absolute", left: x - NODE / 2, top: y - NODE / 2, width: NODE, height: NODE, borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "var(--bg-card)", border: "3px solid var(--accent)",
                }}
              >
                <Icon icon={p.icon} size="lg" tone="accent" />
              </div>
              <div
                style={{
                  position: "absolute", top: y - 56, width: "560px", textAlign: right ? "left" : "right",
                  ...(right ? { left: x + NODE / 2 + 22 } : { left: x - NODE / 2 - 22 - 560 }),
                }}
              >
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "20px", color: "var(--cream-muted)" }}>PHASE {i + 1}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "33px", color: "var(--cream)", lineHeight: 1.2 }}>{p.name}</div>
                <div className="bangla" style={{ fontSize: "25px", color: "var(--cream-muted)" }}>{p.what}</div>
              </div>
            </div>
          );
        })}
      </div>
      <Chip on={on(6)} tone="blue">প্রথম ৩টায় ঠিক করি কী test করব আর কীভাবে। পরের ৩টায় চালাই আর শেষ করি।</Chip>
    </Frame>
  );
}
