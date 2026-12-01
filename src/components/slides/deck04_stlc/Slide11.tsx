"use client";

import React from "react";
import { Bug, CircleCheck, CircleX, Play, RefreshCw, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Frame, Icon, stepCls, useOn } from "./shared";

const W = 1720;
const H = 640;
const TOP = { x: W / 2, y: 10, w: 560, h: 100 };
const BR_Y = 200;
const BR_W = 440;
const BR_H = 150;
const BRX = [260, W / 2, W - 260]; // centres of Pass / Fail / Blocked
const BUG = { y: 400, h: 90, w: 440 };
const RET = { y: 535, h: 100, w: 560 };

type Node = { x: number; y: number; w: number; h: number };
const box = (n: Node) => ({ position: "absolute" as const, left: n.x - n.w / 2, top: n.y, width: n.w, height: n.h });

const OUT: { icon: LucideIcon; name: string; tone: string; color: string; mono?: string[] }[] = [
  { icon: CircleCheck, name: "Pass", tone: "card-green", color: "var(--green)", mono: ["TC_LOGIN_01"] },
  { icon: CircleX, name: "Fail", tone: "card-red", color: "var(--red)", mono: ["TC_LOGIN_05", "৫ বারের পরও login হচ্ছে"] },
  { icon: TriangleAlert, name: "Blocked", tone: "card-orange", color: "var(--orange)" },
];

export function Slide11() {
  const on = useOn();
  const fade = (s: number) => ({ opacity: on(s) ? 1 : 0, transition: "opacity .6s var(--ease-out-expo)" });
  const line = { stroke: "var(--accent)", strokeWidth: 4, strokeLinecap: "round" as const, fill: "none" };
  return (
    <Frame n={11} zoom={1} eyebrow="Phase 5" title={<>চালাও, মেলাও, <span className="hl">Pass / Fail / Blocked</span></>} bn="QA-র মূল কাজ">
      <div style={{ position: "relative", width: `${W}px`, maxWidth: "100%", height: `${H}px`, margin: "0 auto" }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }} aria-hidden="true">
          <defs>
            <marker id="s11-arrow" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" refX="12" refY="8" orient="auto">
              <path d="M0,0 L16,8 L0,16 z" fill="var(--accent)" />
            </marker>
          </defs>
          <g style={fade(2)}>
            {BRX.map((x) => (
              <path key={x} d={`M${TOP.x},${TOP.y + TOP.h} C${TOP.x},${BR_Y - 40} ${x},${BR_Y - 60} ${x},${BR_Y}`} {...line} markerEnd="url(#s11-arrow)" />
            ))}
          </g>
          <g style={fade(3)}>
            <path d={`M${(W / 2)},${BR_Y + BR_H} L${(W / 2)},${BUG.y}`} {...line} stroke="var(--red)" markerEnd="url(#s11-arrow)" />
          </g>
          <g style={fade(4)}>
            <path d={`M${(W / 2)},${BUG.y + BUG.h} L${(W / 2)},${RET.y}`} {...line} markerEnd="url(#s11-arrow)" />
            <path d={`M${W / 2 - RET.w / 2},${RET.y + RET.h / 2} H 18 V ${TOP.y + TOP.h / 2} H ${W / 2 - TOP.w / 2}`} {...line} strokeDasharray="12 10" markerEnd="url(#s11-arrow)" />
          </g>
        </svg>

        <div className={stepCls(on(1), "card card-blue")} style={{ ...box(TOP), display: "flex", alignItems: "center", gap: "16px", padding: "0 26px" }}>
          <Icon icon={Play} size="lg" tone="accent" />
          <div>
            <div className="card-title" style={{ fontSize: "32px", marginBottom: 0 }}>Test case চালাও</div>
            <div className="bangla" style={{ fontSize: "23px", color: "var(--cream-muted)" }}>actual result expected-এর সাথে মেলাও</div>
          </div>
        </div>

        {OUT.map((o, i) => (
          <div
            key={o.name}
            className={stepCls(on(2), `card ${o.tone}`)}
            style={{ ...box({ x: BRX[i] ?? 0, y: BR_Y, w: BR_W, h: BR_H }), display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 24px", gap: "6px" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Icon icon={o.icon} size="lg" tone="current" />
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "36px", color: o.color }}>{o.name}</span>
            </div>
            {o.mono?.map((m, mi) => (
              <div key={m} className={mi === 0 ? undefined : "bangla"} style={{ fontFamily: mi === 0 ? "var(--font-mono)" : undefined, fontSize: mi === 0 ? "22px" : "23px", color: mi === 0 ? "var(--orange)" : "var(--cream)", opacity: on(3) ? 1 : 0, transition: "opacity .6s var(--ease-out-expo)" }}>{m}</div>
            ))}
          </div>
        ))}

        <div className={stepCls(on(3), "card card-red")} style={{ ...box({ x: (W / 2), y: BUG.y, w: BUG.w, h: BUG.h }), display: "flex", alignItems: "center", gap: "14px", padding: "0 24px" }}>
          <Icon icon={Bug} size="lg" tone="red" />
          <span className="card-title" style={{ fontSize: "32px", marginBottom: 0 }}>Bug log করো</span>
        </div>

        <div className={stepCls(on(4), "card card-purple")} style={{ ...box({ x: (W / 2), y: RET.y, w: RET.w, h: RET.h }), display: "flex", alignItems: "center", gap: "14px", padding: "0 24px" }}>
          <Icon icon={RefreshCw} size="lg" tone="accent" />
          <div>
            <div className="card-title" style={{ fontSize: "30px", marginBottom: 0 }}>Dev fix → Retest → regression</div>
            <div className="bangla" style={{ fontSize: "21px", color: "var(--cream-muted)" }}>progress update চলে</div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
