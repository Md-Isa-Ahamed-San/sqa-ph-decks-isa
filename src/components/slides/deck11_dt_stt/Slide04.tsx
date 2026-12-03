"use client";

import React from "react";
import { ArrowRight, MinusCircle } from "lucide-react";
import { Chip, Frame, Icon, IconBadge, stepCls, useOn } from "./shared";

function MiniRuleCol({
  title,
  c1,
  c2,
  c3,
  action,
  highlightC1 = false,
}: {
  title: string;
  c1: string;
  c2: string;
  c3: string;
  action: string;
  highlightC1?: boolean;
}) {
  const rows = [
    { label: "Is Member?", val: c1, hl: highlightC1 },
    { label: "Cart >= 1000?", val: c2, hl: false },
    { label: "Valid Coupon?", val: c3, hl: false },
  ];

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: `1px solid ${highlightC1 ? "var(--orange-border)" : "var(--purple-border)"}`,
        borderRadius: "14px",
        padding: "20px 22px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 800, color: highlightC1 ? "var(--orange)" : "var(--accent)", textAlign: "center" }}>
        {title}
      </div>
      {rows.map((r) => (
        <div
          key={r.label}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 14px",
            borderRadius: "8px",
            background: r.hl ? "var(--orange-bg)" : "var(--bg-deep)",
            border: `1px solid ${r.hl ? "var(--orange-border)" : "var(--gray-line)"}`,
          }}
        >
          <span style={{ fontFamily: "var(--font-display)", fontSize: "19px", color: "var(--cream-muted)" }}>{r.label}</span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "22px",
              fontWeight: 800,
              color: r.val === "-" ? "var(--orange)" : r.val === "Y" ? "var(--accent)" : "var(--red)",
            }}
          >
            {r.val}
          </span>
        </div>
      ))}
      <div
        style={{
          marginTop: "4px",
          padding: "12px 14px",
          borderRadius: "10px",
          background: "var(--purple-bg)",
          border: "1px solid var(--purple-border)",
          textAlign: "center",
          fontFamily: "var(--font-mono)",
          fontSize: "22px",
          fontWeight: 800,
          color: "var(--cream)",
        }}
      >
        Action: {action}
      </div>
    </div>
  );
}

export function Slide04() {
  const on = useOn();

  return (
    <Frame
      n={4}
      eyebrow="Technique 01 · Smart Reduction"
      title={
        <>
          Collapsing with <span className="hl">Don&apos;t-Care (-)</span>
        </>
      }
      bn="যেই condition-এ result বদলায় না, সেখানে '-' বসিয়ে Test Case কমান"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 72px 1.1fr", gap: "18px", alignItems: "center", width: "100%" }}>
        <div className={stepCls(on(1), "")}>
          <MiniRuleCol title="Raw Rule A" c1="Y" c2="N" c3="N" action="0%" />
        </div>

        <div className={stepCls(on(1), "")}>
          <MiniRuleCol title="Raw Rule B" c1="N" c2="N" c3="N" action="0%" />
        </div>

        <div className={stepCls(on(2), "")} style={{ display: "flex", justifyContent: "center" }}>
          <IconBadge icon={ArrowRight} size="lg" tone="orange" />
        </div>

        <div className={stepCls(on(2), "")} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <MiniRuleCol title="Collapsed Rule (-)" c1="-" c2="N" c3="N" action="0%" highlightC1 />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "10px 16px", borderRadius: "10px", background: "var(--green-bg)", border: "1px solid var(--purple-border)" }}>
            <Icon icon={MinusCircle} size="sm" tone="accent" />
            <span className="bangla" style={{ fontSize: "19px", fontWeight: 700, color: "var(--accent)" }}>
              Coverage Same · কম Test Case!
            </span>
          </div>
        </div>
      </div>

      <Chip on={on(3)} tone="orange">
        মনে রাখবেন: <strong>N</strong> মানে condition মিথ্যা, আর <strong>-</strong> মানে এখানে এই condition-টা কোনো factor-ই না। Action একটুও আলাদা হলে merge করবেন না!
      </Chip>
    </Frame>
  );
}
