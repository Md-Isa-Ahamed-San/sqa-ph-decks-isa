"use client";

import React from "react";
import { XCircle, CheckCircle2, CreditCard } from "lucide-react";
import { Chip, Frame, Icon, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface Partition {
  step: number;
  zone: string;
  range: string;
  tone: Tone;
  icon: typeof XCircle;
  iconTone: "red" | "blue";
  accentVar: string;
  rep: string;
  lengthTag: string;
  outcome: string;
  bn: string;
  extraTag?: string;
}

const PARTITIONS: Partition[] = [
  {
    step: 1,
    zone: "1. Invalid Low",
    range: "< 8 chars",
    tone: "red",
    icon: XCircle,
    iconTone: "red",
    accentVar: "var(--red)",
    rep: "1234",
    lengthTag: "4 chars",
    outcome: "Blocked · Error",
    bn: "8-এর কম হলে app error দেখিয়ে আটকে দেবে",
  },
  {
    step: 2,
    zone: "2. Valid Class",
    range: "8 – 20 chars",
    tone: "blue",
    icon: CheckCircle2,
    iconTone: "blue",
    accentVar: "var(--blue)",
    rep: "Pass@1234567",
    lengthTag: "12 chars",
    outcome: "Accepted · PASS",
    bn: "8 থেকে 20-এর যেকোনো ১টা value-ই পুরো valid group check করে",
  },
  {
    step: 3,
    zone: "3. Invalid High",
    range: "> 20 chars",
    tone: "red",
    icon: XCircle,
    iconTone: "red",
    accentVar: "var(--red)",
    rep: "25-char string",
    lengthTag: "25 chars",
    outcome: "Blocked · Error",
    bn: "শুধু কমটা না — ওপরের invalid class-ও check করতে হয়!",
    extraTag: "DON'T FORGET > MAX",
  },
];

export function Slide03() {
  const on = useOn();

  return (
    <Frame
      n={3}
      eyebrow="Technique 01 · Grouping"
      title={
        <>
          <span className="hl">Equivalence Partitioning</span> (EP)
        </>
      }
      bn="একই আচরণের input = ১টা group, প্রতিটা থেকে ১টা representative value"
    >
      {/* Special Form #1: 3-Zone Horizontal Number-Line Partition Bar */}
      <div
        className="card reveal d3"
        style={{
          padding: "24px 30px",
          border: "1px solid rgba(var(--accent-rgb), 0.35)",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "21px", fontWeight: 800, color: "var(--cream)" }}>
            FIELD RULE: Password Length = <span style={{ color: "var(--accent)" }}>8 to 20 characters</span> (Inclusive)
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "16px",
              fontWeight: 700,
              padding: "6px 14px",
              borderRadius: "999px",
              background: "var(--purple-bg)",
              color: "var(--accent)",
              border: "1px solid var(--purple-border)",
            }}
          >
            1 Rep Value / Group = 3 Test Values
          </span>
        </div>

        {/* Continuous Segmented Number-Line Bar */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr 1fr", alignItems: "center", position: "relative" }}>
          <div
            style={{
              height: "48px",
              borderRadius: "12px 0 0 12px",
              background: "var(--red-bg)",
              border: "2px solid var(--red-border)",
              borderRight: "3px solid var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-mono)",
              fontSize: "19px",
              fontWeight: 800,
              color: "var(--red)",
              opacity: on(1) ? 1 : 0.25,
              transition: "opacity 0.35s var(--ease-out-expo)",
            }}
          >
            INVALID LOW (&lt; 8)
          </div>
          <div
            style={{
              height: "56px",
              background: "var(--blue-bg)",
              borderTop: "2px solid var(--blue)",
              borderBottom: "2px solid var(--blue)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 20px",
              fontFamily: "var(--font-mono)",
              fontSize: "20px",
              fontWeight: 800,
              color: "var(--blue)",
              opacity: on(2) ? 1 : 0.25,
              transition: "opacity 0.35s var(--ease-out-expo)",
            }}
          >
            <span>8</span>
            <span>VALID (8 – 20)</span>
            <span>20</span>
          </div>
          <div
            style={{
              height: "48px",
              borderRadius: "0 12px 12px 0",
              background: "var(--red-bg)",
              border: "2px solid var(--red-border)",
              borderLeft: "3px solid var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-mono)",
              fontSize: "19px",
              fontWeight: 800,
              color: "var(--red)",
              opacity: on(3) ? 1 : 0.25,
              transition: "opacity 0.35s var(--ease-out-expo)",
            }}
          >
            INVALID HIGH (&gt; 20)
          </div>
        </div>
      </div>

      {/* 3 Partition Detail Cards Aligned Under the Bar */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr 1fr", gap: "20px", width: "100%" }}>
        {PARTITIONS.map((p) => (
          <div
            key={p.zone}
            className={stepCls(on(p.step), `card card-${p.tone}`)}
            style={{
              minHeight: "345px",
              padding: "28px 26px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", marginBottom: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <IconBadge icon={p.icon} size="md" tone={p.iconTone} />
                  <div className="card-title" style={{ fontSize: "26px", color: p.accentVar }}>
                    {p.zone}
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "15px",
                    fontWeight: 800,
                    padding: "4px 10px",
                    borderRadius: "8px",
                    background: "var(--bg-deep)",
                    color: p.accentVar,
                    border: "1px solid var(--gray-line)",
                  }}
                >
                  {p.range}
                </span>
              </div>

              <div
                style={{
                  padding: "18px 20px",
                  borderRadius: "12px",
                  background: "var(--bg-deep)",
                  border: "1px solid var(--gray-line)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "15px", color: "var(--cream-muted)" }}>
                    REP VALUE
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 700, color: p.accentVar }}>
                    {p.lengthTag}
                  </span>
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "24px", fontWeight: 800, color: "var(--cream)" }}>
                  {p.rep}
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 700, color: p.accentVar }}>
                  → {p.outcome}
                </div>
              </div>
            </div>

            <div>
              {p.extraTag && (
                <div
                  style={{
                    display: "inline-block",
                    marginBottom: "10px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "14px",
                    fontWeight: 800,
                    padding: "4px 10px",
                    borderRadius: "999px",
                    background: "var(--orange-bg)",
                    color: "var(--orange)",
                    border: "1px solid var(--orange-border)",
                  }}
                >
                  {p.extraTag}
                </div>
              )}
              <div className="bangla" style={{ fontSize: "21px", color: "var(--cream)", lineHeight: 1.48 }}>
                {p.bn}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Chip on={on(3)} tone="purple">
        <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", verticalAlign: "middle" }}>
          <Icon icon={CreditCard} size="sm" tone="accent" />
          <span>Unordered option-এও EP চলে: Payment Method (bKash · Nagad · Card = Valid, Unsupported = Invalid)</span>
        </span>
      </Chip>
    </Frame>
  );
}
