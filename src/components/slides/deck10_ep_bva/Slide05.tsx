"use client";

import React from "react";
import { Zap, ShieldCheck } from "lucide-react";
import { Frame, Icon, stepCls, useOn } from "./shared";

interface PinNode {
  val: string;
  label: string;
  kind: "invalid" | "boundary" | "inside";
}

const TWO_POINT_LEFT: PinNode[] = [
  { val: "17", label: "Min - 1", kind: "invalid" },
  { val: "18", label: "Min", kind: "boundary" },
];
const TWO_POINT_RIGHT: PinNode[] = [
  { val: "60", label: "Max", kind: "boundary" },
  { val: "61", label: "Max + 1", kind: "invalid" },
];

const THREE_POINT_LEFT: PinNode[] = [
  { val: "17", label: "Min - 1", kind: "invalid" },
  { val: "18", label: "Min", kind: "boundary" },
  { val: "19", label: "Min + 1", kind: "inside" },
];
const THREE_POINT_RIGHT: PinNode[] = [
  { val: "59", label: "Max - 1", kind: "inside" },
  { val: "60", label: "Max", kind: "boundary" },
  { val: "61", label: "Max + 1", kind: "invalid" },
];

function PinChip({ node }: { node: PinNode }) {
  const palette =
    node.kind === "invalid"
      ? { bg: "var(--red-bg)", fg: "var(--red)", border: "var(--red-border)" }
      : node.kind === "inside"
        ? { bg: "var(--orange-bg)", fg: "var(--orange)", border: "var(--orange-border)" }
        : { bg: "var(--blue-bg)", fg: "var(--blue)", border: "var(--blue-border)" };

  return (
    <div
      style={{
        padding: "16px 20px",
        borderRadius: "12px",
        background: palette.bg,
        border: `2px solid ${palette.border}`,
        textAlign: "center",
        minWidth: "100px",
      }}
    >
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "30px", fontWeight: 900, color: palette.fg, lineHeight: 1.1 }}>
        {node.val}
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 700, color: "var(--cream-muted)", marginTop: "6px" }}>
        {node.label}
      </div>
    </div>
  );
}

export function Slide05() {
  const on = useOn();

  return (
    <Frame
      n={5}
      eyebrow="BVA Depth · ISTQB CTFL 4.0 · Interview Favorite"
      title={
        <>
          <span className="hl">2-Point</span> বনাম <span className="hl">3-Point</span> BVA (Age 18–60)
        </>
      }
      bn="প্রতি border-এ ২টা বনাম ৩টা value — আর কখন কোনটা বেছে নেব"
    >
      {/* Special Form #2: Dual Number-Line Boundary Track */}
      {/* Track 1: 2-Point BVA (4 Values) */}
      <div
        className={stepCls(on(1), "card card-blue")}
        style={{
          padding: "34px 34px",
          display: "flex",
          flexDirection: "column",
          gap: "22px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span className="card-title" style={{ fontSize: "28px", color: "var(--blue)" }}>
              2-Point BVA (4 Values)
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)" }}>
              Boundary + Outside Neighbor
            </span>
          </div>
          <span
            className="bangla"
            style={{
              fontSize: "19px",
              fontWeight: 700,
              padding: "6px 16px",
              borderRadius: "999px",
              background: "var(--red-bg)",
              color: "var(--cream)",
              border: "1px solid var(--red-border)",
            }}
          >
            মোট ২টা না — প্রতি border-এ ২টা = ৪টা!
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: "24px" }}>
          <div style={{ display: "flex", gap: "12px" }}>
            {TWO_POINT_LEFT.map((n) => (
              <PinChip key={`2p-${n.val}`} node={n} />
            ))}
          </div>

          <div
            style={{
              height: "14px",
              borderRadius: "999px",
              background: "var(--blue-bg)",
              border: "2px solid var(--blue)",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                background: "var(--bg-card)",
                padding: "4px 16px",
                borderRadius: "999px",
                fontFamily: "var(--font-mono)",
                fontSize: "18px",
                fontWeight: 800,
                color: "var(--blue)",
                border: "1px solid var(--blue-border)",
              }}
            >
              VALID AGE: 18 ──────── 60
            </span>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            {TWO_POINT_RIGHT.map((n) => (
              <PinChip key={`2p-${n.val}`} node={n} />
            ))}
          </div>
        </div>
      </div>

      {/* Track 2: 3-Point BVA (6 Values) */}
      <div
        className={stepCls(on(2), "card card-orange")}
        style={{
          padding: "34px 34px",
          display: "flex",
          flexDirection: "column",
          gap: "22px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span className="card-title" style={{ fontSize: "28px", color: "var(--orange)" }}>
              3-Point BVA (6 Values)
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)" }}>
              Outside + Boundary + Inside Neighbor
            </span>
          </div>
          <span
            className="bangla"
            style={{
              fontSize: "19px",
              fontWeight: 700,
              padding: "6px 16px",
              borderRadius: "999px",
              background: "var(--orange-bg)",
              color: "var(--orange)",
              border: "1px solid var(--orange-border)",
            }}
          >
            ভেতরের neighbor (19 ও 59) যোগ হয়!
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: "20px" }}>
          <div style={{ display: "flex", gap: "10px" }}>
            {THREE_POINT_LEFT.map((n) => (
              <PinChip key={`3p-${n.val}`} node={n} />
            ))}
          </div>

          <div
            style={{
              height: "14px",
              borderRadius: "999px",
              background: "var(--orange-bg)",
              border: "2px solid var(--orange)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                background: "var(--bg-card)",
                padding: "4px 14px",
                borderRadius: "999px",
                fontFamily: "var(--font-mono)",
                fontSize: "17px",
                fontWeight: 800,
                color: "var(--orange)",
                border: "1px solid var(--orange-border)",
              }}
            >
              18 ──── 60
            </span>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            {THREE_POINT_RIGHT.map((n) => (
              <PinChip key={`3p-${n.val}`} node={n} />
            ))}
          </div>
        </div>
      </div>

      {/* Step 3: When to Choose Which */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", width: "100%" }}>
        <div
          className={stepCls(on(3), "card card-blue")}
          style={{ padding: "26px 28px", display: "flex", alignItems: "center", gap: "16px" }}
        >
          <Icon icon={Zap} size="lg" tone="blue" />
          <div>
            <div className="card-title" style={{ fontSize: "24px", color: "var(--blue)" }}>
              Regular Fields → 2-Point BVA
            </div>
            <div className="bangla" style={{ fontSize: "21px", color: "var(--cream)", lineHeight: 1.45 }}>
              কম Test Case-এ &lt; বনাম &lt;= off-by-one bug ধরে ফেলে
            </div>
          </div>
        </div>

        <div
          className={stepCls(on(3), "card card-orange")}
          style={{ padding: "26px 28px", display: "flex", alignItems: "center", gap: "16px" }}
        >
          <Icon icon={ShieldCheck} size="lg" tone="orange" />
          <div>
            <div className="card-title" style={{ fontSize: "24px", color: "var(--orange)" }}>
              High-Risk (Payment) → 3-Point BVA
            </div>
            <div className="bangla" style={{ fontSize: "21px", color: "var(--cream)", lineHeight: 1.45 }}>
              ভুলে == লিখলেও ধরে! Interview-তে Age 18–60 খুব আসে
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
