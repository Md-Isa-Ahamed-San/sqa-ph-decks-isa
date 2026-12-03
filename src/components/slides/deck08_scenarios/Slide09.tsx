"use client";

import React from "react";
import { Chip, Frame, useOn } from "./shared";

interface MatrixRow {
  step: number;
  id: string;
  req: string;
  area: string;
  scenario: string;
  type: "Positive" | "Negative" | "Edge" | "E2E";
  priority: "P0" | "P1";
}

const MATRIX: MatrixRow[] = [
  { step: 1, id: "TS-CHK-01", req: "REQ-01", area: "Cart", scenario: "Verify cart displays correct item, qty & auto-updated total", type: "Positive", priority: "P0" },
  { step: 1, id: "TS-CHK-02", req: "REQ-01", area: "Cart", scenario: "Verify empty cart blocks user from entering checkout", type: "Negative", priority: "P1" },
  { step: 2, id: "TS-CHK-03", req: "REQ-02", area: "Coupon", scenario: "Verify valid coupon (SAVE10) reduces order total by 10%", type: "Positive", priority: "P1" },
  { step: 2, id: "TS-CHK-04", req: "REQ-02", area: "Coupon", scenario: "Verify invalid/expired coupon (EXPIRED50) shows error", type: "Negative", priority: "P1" },
  { step: 3, id: "TS-CHK-05", req: "REQ-03", area: "Shipping", scenario: "Verify missing address or phone blocks payment", type: "Negative", priority: "P0" },
  { step: 4, id: "TS-CHK-06", req: "REQ-04", area: "Payment", scenario: "Verify valid COD/Card completes order (#ORD-1042) & clears cart", type: "E2E", priority: "P0" },
  { step: 4, id: "TS-CHK-07", req: "REQ-04", area: "Payment", scenario: "Verify declined Card shows error & creates no order", type: "Negative", priority: "P0" },
  { step: 4, id: "TS-CHK-08", req: "REQ-04", area: "Payment", scenario: "Verify double-clicking Place Order creates only one order", type: "Edge", priority: "P1" },
];

const TYPE_COLOR: Record<MatrixRow["type"], string> = {
  Positive: "var(--accent)",
  Negative: "var(--red)",
  Edge: "var(--orange)",
  E2E: "var(--blue)",
};

export function Slide09() {
  const on = useOn();

  return (
    <Frame
      n={9}
      eyebrow="Walkthrough · Part 2 · Key Deliverable"
      title={
        <>
          E-Commerce Checkout <span className="hl">Test Scenario Matrix</span>
        </>
      }
      bn="৬ কলামে পুরো Coverage ও Priority এক নজরে"
    >
      {/* 6-Column Test Scenario Matrix Table */}
      <div
        className="card reveal d3"
        style={{
          padding: 0,
          overflow: "hidden",
          border: "1px solid rgba(var(--accent-rgb), 0.35)",
          width: "100%",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "var(--bg-deep)", borderBottom: "1px solid var(--gray-line)" }}>
              {["Scenario ID", "Req ID", "Sub-Area", "Test Scenario (What to Test)", "Type", "Priority"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "16px 18px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "19px",
                    fontWeight: 700,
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
            {MATRIX.map((row) => {
              const visible = on(row.step);
              return (
                <tr
                  key={row.id}
                  style={{
                    borderBottom: "1px solid var(--gray-line)",
                    opacity: visible ? 1 : 0.14,
                    background: visible ? "transparent" : "var(--bg-deep)",
                    transition: "opacity 0.35s var(--ease-out-expo)",
                  }}
                >
                  <td style={{ padding: "15px 18px", fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 800, color: "var(--cream)", whiteSpace: "nowrap" }}>
                    {row.id}
                  </td>
                  <td style={{ padding: "15px 18px", fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 700, color: "var(--blue)", whiteSpace: "nowrap" }}>
                    {row.req}
                  </td>
                  <td style={{ padding: "15px 18px", fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 600, color: "var(--cream-muted)", whiteSpace: "nowrap" }}>
                    {row.area}
                  </td>
                  <td style={{ padding: "15px 18px", fontFamily: "var(--font-display)", fontSize: "21px", color: "var(--cream)", lineHeight: 1.3 }}>
                    {row.scenario}
                  </td>
                  <td style={{ padding: "15px 18px", whiteSpace: "nowrap" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "16px",
                        fontWeight: 700,
                        padding: "4px 12px",
                        borderRadius: "8px",
                        background: "var(--bg-deep)",
                        color: TYPE_COLOR[row.type],
                        border: "1px solid var(--gray-line)",
                      }}
                    >
                      {row.type}
                    </span>
                  </td>
                  <td style={{ padding: "15px 18px", whiteSpace: "nowrap" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "16px",
                        fontWeight: 800,
                        padding: "4px 12px",
                        borderRadius: "8px",
                        background: row.priority === "P0" ? "var(--red-bg)" : "var(--orange-bg)",
                        color: row.priority === "P0" ? "var(--red)" : "var(--orange)",
                        border: row.priority === "P0" ? "1px solid var(--red-border)" : "1px solid var(--orange-border)",
                      }}
                    >
                      {row.priority}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Chip on={on(4)} tone="green">
        Coverage Audit: 4/4 Req ID Covered · Positive + Negative + Edge + E2E · 4 P0 / 4 P1 (সবাইকে P0 না!)
      </Chip>
    </Frame>
  );
}
