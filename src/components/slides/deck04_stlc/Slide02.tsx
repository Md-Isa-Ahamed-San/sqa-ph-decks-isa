"use client";

import React from "react";
import { DoorClosed, DoorOpen, Layers, PackageCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Frame, Icon, IconBadge, stepCls, useOn } from "./shared";

const W = 1720;
const H = 620;
const HUB = { x: W / 2, y: 215, r: 100 };
const CARD_W = 500;
const CARD_H = 190;

const BRANCHES_X = { entryX: 40, exitX: W - 40 - CARD_W, delX: (W - CARD_W) / 2, topY: 120, botY: H - CARD_H };
const BRANCHES: { icon: LucideIcon; title: string; line: string; bn: string; tone: string; x: number; y: number }[] = [
  { icon: DoorOpen, title: "Entry criteria", line: "Phase শুরু করার condition", bn: "পূরণ না হলে শুরু করা উচিত না", tone: "card-green", x: 40, y: 120 },
  { icon: DoorClosed, title: "Exit criteria", line: "Phase শেষ করার condition", bn: "পূরণ হলে তবেই পরের phase", tone: "card-blue", x: W - 40 - CARD_W, y: 120 },
  { icon: PackageCheck, title: "Deliverable", line: "শেষে যে output তৈরি হয়", bn: "কাজের প্রমাণ", tone: "card-orange", x: (W - CARD_W) / 2, y: H - CARD_H },
];

export function Slide02() {
  const on = useOn();
  // line from hub edge to each card edge
  const lines = [
    { x1: HUB.x - HUB.r, y1: HUB.y, x2: BRANCHES_X.entryX + CARD_W, y2: BRANCHES_X.topY + CARD_H / 2 },
    { x1: HUB.x + HUB.r, y1: HUB.y, x2: BRANCHES_X.exitX, y2: BRANCHES_X.topY + CARD_H / 2 },
    { x1: HUB.x, y1: HUB.y + HUB.r, x2: HUB.x, y2: BRANCHES_X.botY },
  ];
  return (
    <Frame n={2} zoom={1} eyebrow="Core idea" title={<>প্রতিটা phase-এর <span className="hl">তিনটা জিনিস</span></>} bn="শুরুর শর্ত, শেষের শর্ত, আর একটা output">
      <div style={{ position: "relative", width: `${W}px`, maxWidth: "100%", height: `${H}px`, margin: "0 auto" }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }} fill="none" aria-hidden="true">
          {lines.map((l, i) => (
            <line
              key={i}
              x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
              stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 10"
              style={{ opacity: on(i + 1) ? 1 : 0, transition: "opacity .6s var(--ease-out-expo)" }}
            />
          ))}
        </svg>

        <div
          style={{
            position: "absolute", left: HUB.x - HUB.r, top: HUB.y - HUB.r, width: HUB.r * 2, height: HUB.r * 2, borderRadius: "50%",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px",
            background: "var(--bg-card)", border: "3px solid var(--accent)",
          }}
        >
          <Icon icon={Layers} size="lg" tone="accent" />
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "34px", color: "var(--cream)" }}>Phase</div>
          <div className="bangla" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>প্রতিটা phase</div>
        </div>

        {BRANCHES.map((b, i) => (
          <div
            key={b.title}
            className={stepCls(on(i + 1), `card ${b.tone}`)}
            style={{ position: "absolute", left: b.x, top: b.y, width: CARD_W, height: CARD_H, padding: "20px 24px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "6px" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <IconBadge icon={b.icon} size="lg" tone="accent" />
              <div className="card-title" style={{ fontSize: "32px", marginBottom: 0 }}>{b.title}</div>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "26px", color: "var(--cream)" }}>{b.line}</div>
            <div className="bangla" style={{ fontSize: "23px", color: "var(--cream-muted)" }}>{b.bn}</div>
          </div>
        ))}
      </div>
    </Frame>
  );
}
