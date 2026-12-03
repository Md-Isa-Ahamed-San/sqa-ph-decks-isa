"use client";

import React from "react";
import { ArrowRight, ArrowDown, Ban } from "lucide-react";
import { Frame, Icon, IconBadge, stepCls, useOn } from "./shared";

const FORWARD_STATES = [
  { name: "Pending", trigger: "Pay", tag: "Initial" },
  { name: "Confirmed", trigger: "Ship", tag: "Active" },
  { name: "Shipped", trigger: "Deliver", tag: "In Transit" },
  { name: "Delivered", trigger: "", tag: "Terminal" },
];

const INVALID_TRAPS = [
  "Shipped + Cancel → Blocked!",
  "Delivered + Cancel → Blocked!",
  "Cancelled + Pay → Blocked!",
  "Pending + Deliver → Blocked!",
];

export function Slide08() {
  const on = useOn();

  return (
    <Frame
      n={8}
      eyebrow="Walkthrough 02 · rahim@test.com Order Flow"
      title={
        <>
          Order Status <span className="hl">State Diagram</span>
        </>
      }
      bn="৫টা State, ৫টা Valid path—আর ৪টা Invalid Transition অবশ্যই Block!"
    >
      {/* Step 1: Valid Forward Path */}
      <div
        className={stepCls(on(1), "card card-blue")}
        style={{ padding: "28px 30px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", width: "100%" }}
      >
        {FORWARD_STATES.map((s, idx) => (
          <React.Fragment key={s.name}>
            <div style={{ flex: 1, textAlign: "center", padding: "18px 14px", borderRadius: "14px", background: "var(--bg-deep)", border: `1px solid ${idx === 3 ? "var(--purple-border)" : "var(--blue-border)"}` }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "15px", color: idx === 3 ? "var(--accent)" : "var(--blue)", marginBottom: "6px" }}>
                {s.tag}
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "26px", fontWeight: 800, color: "var(--cream)" }}>
                {s.name}
              </div>
            </div>
            {s.trigger && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "88px" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "17px", fontWeight: 700, color: "var(--accent)" }}>{s.trigger}</span>
                <Icon icon={ArrowRight} size="md" tone="accent" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step 2: Valid Cancel Branches */}
      <div
        className={stepCls(on(2), "card card-orange")}
        style={{ padding: "22px 30px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", width: "100%" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <IconBadge icon={ArrowDown} size="md" tone="orange" />
          <div>
            <div className="card-title" style={{ fontSize: "25px" }}>Valid Cancel Paths (2 Transitions)</div>
            <div className="bangla" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>
              <strong>Pending</strong> বা <strong>Confirmed</strong> অবস্থায় Cancel click করলে → <strong>Cancelled</strong> (Refund শুরু)
            </div>
          </div>
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "22px", fontWeight: 800, padding: "12px 24px", borderRadius: "12px", background: "var(--orange-bg)", color: "var(--orange)", border: "1px solid var(--orange-border)", whiteSpace: "nowrap" }}>
          Cancelled (Terminal)
        </div>
      </div>

      {/* Step 3: 4 Blocked Invalid Transitions */}
      <div
        className={stepCls(on(3), "card card-red")}
        style={{ padding: "24px 30px", display: "flex", flexDirection: "column", gap: "14px", width: "100%" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Icon icon={Ban} size="md" tone="red" />
          <div className="card-title" style={{ fontSize: "25px", color: "var(--red)" }}>
            4 Invalid Transitions (State Table থেকে ধরা — Must Block!)
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
          {INVALID_TRAPS.map((t) => (
            <div
              key={t}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "20px",
                fontWeight: 700,
                padding: "12px 18px",
                borderRadius: "10px",
                background: "var(--red-bg)",
                color: "var(--cream)",
                border: "1px solid var(--red-border)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}
