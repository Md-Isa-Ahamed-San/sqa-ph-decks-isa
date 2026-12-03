"use client";

import React from "react";
import { Table2, AlertTriangle, Grid3X3 } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn } from "./shared";

const YN_ROWS = [
  { label: "C1", vals: ["Y", "Y", "Y", "Y", "N", "N", "N", "N"] },
  { label: "C2", vals: ["Y", "Y", "N", "N", "Y", "Y", "N", "N"] },
  { label: "C3", vals: ["Y", "N", "Y", "N", "Y", "N", "Y", "N"] },
];

export function Slide03() {
  const on = useOn();

  return (
    <Frame
      n={3}
      eyebrow="Technique 01 · Structure & Formula"
      title={
        <>
          <span className="hl">Decision Table</span> Anatomy (2<sup>N</sup>)
        </>
      }
      bn="Conditions + Actions + Rules—একটা combination-ও যেন বাদ না পড়ে"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: "24px", alignItems: "stretch", width: "100%" }}>
        {/* Step 1: 3 Parts */}
        <div
          className={stepCls(on(1), "card card-purple")}
          style={{ padding: "32px 34px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "18px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <IconBadge icon={Table2} size="lg" tone="purple" />
            <div>
              <div className="card-title" style={{ fontSize: "28px" }}>3 Core Parts of the Table</div>
              <div className="bangla" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>প্রতিটা column = ১টা Test Case</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ background: "var(--bg-deep)", border: "1px solid var(--blue-border)", borderRadius: "12px", padding: "18px 22px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 700, color: "var(--blue)" }}>1. Conditions (Top Rows)</div>
              <div className="bangla" style={{ fontSize: "20px", color: "var(--cream)", marginTop: "4px" }}>যে factor-গুলোর ওপর decision depend করে (Y / N)</div>
            </div>
            <div style={{ background: "var(--bg-deep)", border: "1px solid var(--green-border)", borderRadius: "12px", padding: "18px 22px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 700, color: "var(--accent)" }}>2. Actions (Bottom Rows)</div>
              <div className="bangla" style={{ fontSize: "20px", color: "var(--cream)", marginTop: "4px" }}>System কী output বা কাজ করবে (যেমন Discount %)</div>
            </div>
            <div style={{ background: "var(--bg-deep)", border: "1px solid var(--purple-border)", borderRadius: "12px", padding: "18px 22px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 700, color: "var(--purple)" }}>3. Rules (Vertical Columns)</div>
              <div className="bangla" style={{ fontSize: "20px", color: "var(--cream)", marginTop: "4px" }}>প্রতিটা unique combination = ১টা আলাদা Test Case</div>
            </div>
          </div>
        </div>

        {/* Right column: Step 2 (2^N) + Step 3 (Y/N Pattern) */}
        <div style={{ display: "flex", flexDirection: "column", gap: "22px", justifyContent: "space-between" }}>
          <div
            className={stepCls(on(2), "card card-orange")}
            style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <IconBadge icon={AlertTriangle} size="lg" tone="orange" />
                <div className="card-title" style={{ fontSize: "28px" }}>Total Rules = 2<sup>N</sup></div>
              </div>
              <span className="tool-tag" style={{ fontSize: "16px", padding: "6px 14px", color: "var(--orange)", borderColor: "var(--orange-border)" }}>
                Interview Trap
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "18px", marginTop: "4px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "34px", fontWeight: 800, color: "var(--accent)", background: "var(--bg-deep)", padding: "10px 20px", borderRadius: "12px", border: "1px solid var(--purple-border)" }}>
                2<sup>3</sup> = 8 Rules
              </div>
              <div className="bangla" style={{ fontSize: "21px", color: "var(--cream)", lineHeight: 1.45 }}>
                ৩টা Yes/No condition মানে <strong>2 × 3 = 6 না</strong>—প্রতিটা condition ২টা option দেয়, তাই <strong>8টা Rule!</strong>
              </div>
            </div>
          </div>

          <div
            className={stepCls(on(3), "card card-blue")}
            style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: "16px", flex: 1, justifyContent: "center" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <IconBadge icon={Grid3X3} size="lg" tone="blue" />
              <div>
                <div className="card-title" style={{ fontSize: "26px" }}>Zero-Miss Y/N Fill Pattern</div>
                <div className="bangla" style={{ fontSize: "19px", color: "var(--cream-muted)" }}>অর্ধেক-অর্ধেক করে ভাগ করলে কোনো combination মিস হয় না</div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {YN_ROWS.map((r) => (
                <div key={r.label} style={{ display: "grid", gridTemplateColumns: "64px repeat(8, 1fr)", gap: "8px", alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 700, color: "var(--blue)" }}>{r.label}</span>
                  {r.vals.map((v, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "18px",
                        fontWeight: 700,
                        textAlign: "center",
                        padding: "6px 0",
                        borderRadius: "8px",
                        background: v === "Y" ? "var(--green-bg)" : "var(--red-bg)",
                        color: v === "Y" ? "var(--accent)" : "var(--red)",
                        border: `1px solid ${v === "Y" ? "var(--purple-border)" : "var(--red-border)"}`,
                      }}
                    >
                      {v}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
