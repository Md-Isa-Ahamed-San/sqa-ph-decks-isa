"use client";

import React from "react";
import { TableProperties, CheckCircle2 } from "lucide-react";
import { Frame, Icon, IconBadge, stepCls, useOn } from "./shared";

export function Slide08() {
  const on = useOn();

  return (
    <Frame
      n={8}
      eyebrow="Walkthrough · Part 1 · Age & Checkout Amount"
      title={
        <>
          Walkthrough 1: <span className="hl">Age</span> ও Checkout <span className="hl">Amount</span>
        </>
      }
      bn="2-Point (Age) আর High-Risk 3-Point (Amount) এক নজরে"
    >
      <div
        className="card reveal d3"
        style={{
          padding: 0,
          overflow: "hidden",
          border: "1px solid rgba(var(--accent-rgb), 0.35)",
          width: "100%",
        }}
      >
        {/* Sheet Toolbar */}
        <div
          style={{
            padding: "16px 24px",
            background: "var(--bg-deep)",
            borderBottom: "1px solid var(--gray-line)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <IconBadge icon={TableProperties} size="sm" tone="accent" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 700, color: "var(--cream)" }}>
              EP_BVA_Walkthrough.sheet
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "16px",
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: "8px",
                background: "var(--purple-bg)",
                color: "var(--accent)",
                border: "1px solid var(--purple-border)",
              }}
            >
              Tab: Age &amp; Amount
            </span>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)" }}>
            Nabila&apos;s Combined EP + BVA Data Matrix
          </span>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "var(--bg-card-2)", borderBottom: "1px solid var(--gray-line)" }}>
              {["Field & Rule", "EP (3 Classes)", "BVA Strategy & Values", "Final Smart Set + Extras"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "18px 20px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "19px",
                    fontWeight: 800,
                    color: "var(--accent)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Row 1: Age (18-60) */}
            <tr
              style={{
                borderBottom: "1px solid var(--gray-line)",
                opacity: on(1) ? 1 : 0.14,
                background: on(1) ? "transparent" : "var(--bg-deep)",
                transition: "opacity 0.35s var(--ease-out-expo)",
              }}
            >
              <td style={{ padding: "44px 20px", verticalAlign: "top" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "26px", fontWeight: 800, color: "var(--blue)" }}>
                  1. Age Field
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "20px", color: "var(--cream)", marginTop: "6px" }}>
                  18 – 60 years
                </div>
                <div
                  style={{
                    display: "inline-block",
                    marginTop: "10px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "15px",
                    fontWeight: 700,
                    padding: "4px 12px",
                    borderRadius: "8px",
                    background: "var(--blue-bg)",
                    color: "var(--blue)",
                    border: "1px solid var(--blue-border)",
                  }}
                >
                  Registration · Standard
                </div>
              </td>
              <td style={{ padding: "44px 20px", verticalAlign: "top", fontFamily: "var(--font-mono)", fontSize: "20px", lineHeight: 1.7 }}>
                <div style={{ color: "var(--red)" }}>&lt; 18 → 10</div>
                <div style={{ color: "var(--blue)", fontWeight: 700 }}>18–60 → 30</div>
                <div style={{ color: "var(--red)" }}>&gt; 60 → 75</div>
              </td>
              <td style={{ padding: "44px 20px", verticalAlign: "top", fontFamily: "var(--font-mono)", fontSize: "20px", lineHeight: 1.7 }}>
                <div style={{ color: "var(--accent)", fontWeight: 800 }}>2-Point BVA (4)</div>
                <div style={{ color: "var(--cream)" }}>Lower: 17, 18</div>
                <div style={{ color: "var(--cream)" }}>Upper: 60, 61</div>
              </td>
              <td style={{ padding: "44px 20px", verticalAlign: "top" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "22px", fontWeight: 800, color: "var(--cream)" }}>
                  5 Smart: <span style={{ color: "var(--blue)" }}>17, 18, 30, 60, 61</span>
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "19px", color: "var(--cream-muted)", marginTop: "12px" }}>
                  Extras: Empty &quot;&quot; · &quot;abc&quot;
                </div>
              </td>
            </tr>

            {/* Row 2: Checkout Amount (100-5000 BDT) */}
            <tr
              style={{
                opacity: on(2) ? 1 : 0.14,
                background: on(2) ? "transparent" : "var(--bg-deep)",
                transition: "opacity 0.35s var(--ease-out-expo)",
              }}
            >
              <td style={{ padding: "44px 20px", verticalAlign: "top" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "26px", fontWeight: 800, color: "var(--orange)" }}>
                  2. Checkout Amount
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "20px", color: "var(--cream)", marginTop: "6px" }}>
                  100 – 5000 BDT
                </div>
                <div
                  style={{
                    display: "inline-block",
                    marginTop: "10px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "15px",
                    fontWeight: 800,
                    padding: "4px 12px",
                    borderRadius: "8px",
                    background: "var(--orange-bg)",
                    color: "var(--orange)",
                    border: "1px solid var(--orange-border)",
                  }}
                >
                  HIGH-RISK · PAYMENT
                </div>
              </td>
              <td style={{ padding: "44px 20px", verticalAlign: "top", fontFamily: "var(--font-mono)", fontSize: "20px", lineHeight: 1.7 }}>
                <div style={{ color: "var(--red)" }}>&lt; 100 → 50</div>
                <div style={{ color: "var(--blue)", fontWeight: 700 }}>100–5000 → 1500</div>
                <div style={{ color: "var(--red)" }}>&gt; 5000 → 7000</div>
              </td>
              <td style={{ padding: "44px 20px", verticalAlign: "top", fontFamily: "var(--font-mono)", fontSize: "20px", lineHeight: 1.7 }}>
                <div style={{ color: "var(--orange)", fontWeight: 800 }}>3-Point BVA (6)</div>
                <div style={{ color: "var(--cream)" }}>Lower: 99, 100, 101</div>
                <div style={{ color: "var(--cream)" }}>Upper: 4999, 5000, 5001</div>
              </td>
              <td
                style={{
                  padding: "44px 20px",
                  verticalAlign: "top",
                  opacity: on(3) ? 1 : 0.2,
                  transition: "opacity 0.35s var(--ease-out-expo)",
                }}
              >
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "21px", fontWeight: 800, color: "var(--cream)", lineHeight: 1.45 }}>
                  7 Smart:{" "}
                  <span style={{ color: "var(--orange)" }}>99, 100, 101, 1500, 4999, 5000, 5001</span>
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "19px", color: "var(--cream-muted)", marginTop: "12px" }}>
                  Extras: 0 · -100 (Paisa: 99.99 / 5000.01)
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Step 3 Summary Bar */}
      <div
        className={stepCls(on(3), "card card-orange")}
        style={{
          padding: "20px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Icon icon={CheckCircle2} size="md" tone="orange" />
          <span className="bangla" style={{ fontSize: "22px", fontWeight: 700, color: "var(--cream)" }}>
            Age-এ 2-Point (৫টা value), আর টাকা-পয়সার Amount high-risk বলে 3-Point (৭টা value)!
          </span>
        </div>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "17px",
            fontWeight: 800,
            padding: "6px 14px",
            borderRadius: "999px",
            background: "var(--bg-deep)",
            color: "var(--orange)",
            border: "1px solid var(--orange-border)",
            whiteSpace: "nowrap",
          }}
        >
          Paisa? → 99.99 &amp; 5000.01
        </span>
      </div>
    </Frame>
  );
}
