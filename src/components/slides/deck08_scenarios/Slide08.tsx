"use client";

import React from "react";
import { ShoppingCart } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn, type Tone } from "./shared";

interface ReqMapRow {
  step: number;
  reqId: string;
  area: string;
  ruleText: string;
  tone: Tone;
  accentVar: string;
  scenarios: { id: string; tag: string }[];
}

const ROWS: ReqMapRow[] = [
  {
    step: 1,
    reqId: "REQ-01",
    area: "Cart",
    ruleText: "Item, qty, auto-updated total; empty cart blocks checkout.",
    tone: "blue",
    accentVar: "var(--blue)",
    scenarios: [
      { id: "TS-CHK-01", tag: "Cart Summary" },
      { id: "TS-CHK-02", tag: "Empty Cart Block" },
    ],
  },
  {
    step: 2,
    reqId: "REQ-02",
    area: "Coupon",
    ruleText: "SAVE10 gives 10% off; EXPIRED50 shows error & keeps total.",
    tone: "purple",
    accentVar: "var(--accent)",
    scenarios: [
      { id: "TS-CHK-03", tag: "Valid SAVE10" },
      { id: "TS-CHK-04", tag: "Expired EXPIRED50" },
    ],
  },
  {
    step: 3,
    reqId: "REQ-03",
    area: "Shipping",
    ruleText: "Dhaka address & phone (01711-000000) are required before payment.",
    tone: "orange",
    accentVar: "var(--orange)",
    scenarios: [{ id: "TS-CHK-05", tag: "Missing Address / Phone" }],
  },
  {
    step: 4,
    reqId: "REQ-04",
    area: "Payment",
    ruleText: "COD/Card → #ORD-1042 & clear cart; declined Card shows error.",
    tone: "green",
    accentVar: "var(--accent)",
    scenarios: [
      { id: "TS-CHK-06", tag: "COD / Card E2E" },
      { id: "TS-CHK-07", tag: "Declined Card" },
      { id: "TS-CHK-08", tag: "Double-Click Edge" },
    ],
  },
];

export function Slide08() {
  const on = useOn();

  return (
    <Frame
      n={8}
      eyebrow="Walkthrough · Part 1"
      title={
        <>
          Checkout <span className="hl">US-201</span> → ৮টা Scenario
        </>
      }
      bn="প্রতিটা Requirement থেকে বের হচ্ছে exact Scenario ID"
    >
      {/* Special Form #3: Requirement-to-Scenario Connector Mapping */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px", width: "100%" }}>
        {/* Ticket Header */}
        <div
          className="card reveal d3"
          style={{
            padding: "16px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            border: "1px solid rgba(var(--accent-rgb), 0.45)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <IconBadge icon={ShoppingCart} size="md" tone="accent" />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "20px",
                fontWeight: 800,
                padding: "5px 14px",
                borderRadius: "10px",
                background: "var(--purple-bg)",
                color: "var(--accent)",
                border: "1px solid var(--purple-border)",
              }}
            >
              US-201
            </span>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "24px", fontWeight: 700, color: "var(--cream)" }}>
              E-Commerce Checkout Requirements
            </span>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "19px", color: "var(--cream-muted)" }}>
            rahim@test.com · Wireless Mouse (৳1,200)
          </span>
        </div>

        {/* 4 Mapped Rows: REQ Card -> SVG Connector -> TS-CHK Chips */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {ROWS.map((r) => {
            const active = on(r.step);
            return (
              <div
                key={r.reqId}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.05fr 72px 0.95fr",
                  alignItems: "center",
                }}
              >
                {/* Left: Requirement row */}
                <div
                  className="card"
                  style={{
                    padding: "18px 24px",
                    minHeight: "120px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: "8px",
                    border: active ? "1px solid rgba(var(--accent-rgb), 0.55)" : "1px solid var(--gray-line)",
                    background: active ? "var(--bg-card-2)" : "var(--bg-card)",
                    transition: "border-color 0.35s var(--ease-out-expo), background 0.35s var(--ease-out-expo)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 800, color: r.accentVar }}>
                      {r.reqId}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "16px",
                        fontWeight: 700,
                        padding: "3px 12px",
                        borderRadius: "8px",
                        background: "var(--bg-deep)",
                        color: "var(--cream-muted)",
                        border: "1px solid var(--gray-line)",
                      }}
                    >
                      {r.area}
                    </span>
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "21px", color: "var(--cream)", lineHeight: 1.4 }}>
                    {r.ruleText}
                  </div>
                </div>

                {/* Center: SVG Connector */}
                <svg width="72" height="32" viewBox="0 0 72 32" aria-hidden="true">
                  <line
                    x1="6"
                    y1="16"
                    x2="58"
                    y2="16"
                    stroke={r.accentVar}
                    strokeWidth="3.5"
                    strokeDasharray="6 6"
                    style={{ opacity: active ? 1 : 0.16, transition: "opacity 0.4s var(--ease-out-expo)" }}
                  />
                  <polyline
                    points="51,9 60,16 51,23"
                    fill="none"
                    stroke={r.accentVar}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ opacity: active ? 1 : 0.16, transition: "opacity 0.4s var(--ease-out-expo)" }}
                  />
                </svg>

                {/* Right: Derived TS-CHK Scenario Chips */}
                <div
                  className={stepCls(active, `card card-${r.tone}`)}
                  style={{
                    padding: "16px 22px",
                    minHeight: "120px",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  {r.scenarios.map((sc) => (
                    <div
                      key={sc.id}
                      style={{
                        padding: "10px 16px",
                        borderRadius: "10px",
                        background: "var(--bg-deep)",
                        border: "1px solid var(--gray-line)",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 800, color: r.accentVar }}>
                        {sc.id}
                      </span>
                      <span style={{ fontFamily: "var(--font-display)", fontSize: "19px", color: "var(--cream)" }}>
                        {sc.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}
