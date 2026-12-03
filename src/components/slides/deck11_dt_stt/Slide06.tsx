"use client";

import React from "react";
import { GitCommitHorizontal, TableProperties, ArrowRight, ShieldAlert } from "lucide-react";
import { Chip, Frame, Icon, IconBadge, stepCls, useOn } from "./shared";

const GRID_ROWS = [
  { state: "Pending", pay: "Confirmed", ship: "Blocked", cancel: "Cancelled" },
  { state: "Confirmed", pay: "Blocked", ship: "Shipped", cancel: "Cancelled" },
  { state: "Shipped", pay: "Blocked", ship: "Blocked", cancel: "BLOCKED!" },
];

export function Slide06() {
  const on = useOn();

  return (
    <Frame
      n={6}
      eyebrow="Technique 02 · Catching Hidden Bugs"
      title={
        <>
          State Diagram vs <span className="hl">State Table</span>
        </>
      }
      bn="Diagram-এ শুধু Valid path—আসল bug ধরে State Table-এর ফাঁকা ঘর!"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: "24px", alignItems: "stretch", width: "100%" }}>
        {/* Step 1: State Diagram */}
        <div
          className={stepCls(on(1), "card card-blue")}
          style={{ padding: "30px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "20px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <IconBadge icon={GitCommitHorizontal} size="lg" tone="blue" />
            <div>
              <div className="card-title" style={{ fontSize: "28px" }}>State Diagram</div>
              <div className="bangla" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>শুধু Valid Transitions দেখায়</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", padding: "22px 16px", borderRadius: "14px", background: "var(--bg-deep)", border: "1px solid var(--blue-border)" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 700, padding: "10px 14px", borderRadius: "10px", background: "var(--blue-bg)", color: "var(--blue)", border: "1px solid var(--blue-border)" }}>Pending</span>
            <Icon icon={ArrowRight} size="sm" tone="blue" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 700, padding: "10px 14px", borderRadius: "10px", background: "var(--blue-bg)", color: "var(--blue)", border: "1px solid var(--blue-border)" }}>Confirmed</span>
            <Icon icon={ArrowRight} size="sm" tone="blue" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 700, padding: "10px 14px", borderRadius: "10px", background: "var(--purple-bg)", color: "var(--accent)", border: "1px solid var(--purple-border)" }}>Shipped</span>
          </div>

          <div className="bangla" style={{ fontSize: "21px", color: "var(--cream)", lineHeight: 1.5 }}>
            কেবল তীর ধরে <strong>happy path</strong> চালালে সব pass দেখাবে—কিন্তু যেসব তীর আঁকা নেই, সেগুলো চোখে পড়ে না।
          </div>
        </div>

        {/* Step 2: State Table */}
        <div
          className={stepCls(on(2), "card card-red")}
          style={{ padding: "30px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "18px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <IconBadge icon={TableProperties} size="lg" tone="red" />
            <div>
              <div className="card-title" style={{ fontSize: "28px" }}>State Table (States × Inputs)</div>
              <div className="bangla" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>ফাঁকা ঘর = Invalid Transition ধরে!</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr)", gap: "8px", padding: "0 4px" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 700, color: "var(--cream-muted)" }}>STATE \ INPUT</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 700, color: "var(--blue)", textAlign: "center" }}>Pay</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 700, color: "var(--blue)", textAlign: "center" }}>Ship</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 700, color: "var(--blue)", textAlign: "center" }}>Cancel</span>
            </div>
            {GRID_ROWS.map((r) => (
              <div key={r.state} style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr)", gap: "8px", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 700, color: "var(--cream)" }}>{r.state}</span>
                {[r.pay, r.ship, r.cancel].map((cell, i) => {
                  const isBlocked = cell.toUpperCase().includes("BLOCKED");
                  const isHighlight = r.state === "Shipped" && i === 2;
                  return (
                    <span
                      key={i}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "16px",
                        fontWeight: isHighlight ? 800 : 600,
                        textAlign: "center",
                        padding: "9px 6px",
                        borderRadius: "8px",
                        background: isBlocked ? "var(--red-bg)" : "var(--green-bg)",
                        color: isBlocked ? "var(--red)" : "var(--accent)",
                        border: `1px solid ${isHighlight ? "var(--red)" : isBlocked ? "var(--red-border)" : "var(--purple-border)"}`,
                      }}
                    >
                      {cell}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", background: "var(--bg-deep)", padding: "12px 16px", borderRadius: "10px", border: "1px solid var(--red-border)" }}>
            <Icon icon={ShieldAlert} size="sm" tone="red" />
            <span className="bangla" style={{ fontSize: "19px", color: "var(--cream)" }}>
              UI-তে button hide থাকলেও backend বা refresh-এ invalid transition হয়ে যেতে পারে!
            </span>
          </div>
        </div>
      </div>

      <Chip on={on(2)} tone="purple">
        Interview Rule: State Diagram দেখায় Valid path, আর <strong>State Table</strong> ধরে দেয় সবচেয়ে দামি <strong>Invalid Transition</strong> bug!
      </Chip>
    </Frame>
  );
}
