"use client";

import React from "react";
import { TableProperties } from "lucide-react";
import { Chip, Frame, IconBadge, useOn } from "./shared";

interface PwdRow {
  step: number;
  id: string;
  technique: string;
  kind: "valid" | "invalid";
  input: string;
  len: string;
  expected: string;
}

const PWD_ROWS: PwdRow[] = [
  {
    step: 1,
    id: "TC-PWD-01",
    technique: "BVA Lower Invalid",
    kind: "invalid",
    input: "Pass@12",
    len: "7 chars",
    expected: `Blocked: "Password must be 8–20 characters" (PASS)`,
  },
  {
    step: 2,
    id: "TC-PWD-02",
    technique: "BVA Lower Valid",
    kind: "valid",
    input: "Pass@123",
    len: "8 chars",
    expected: "Accepted · Lower boundary valid (PASS)",
  },
  {
    step: 2,
    id: "TC-PWD-03",
    technique: "EP Nominal Valid",
    kind: "valid",
    input: "Pass@1234567",
    len: "12 chars",
    expected: "Accepted · Typical middle valid (PASS)",
  },
  {
    step: 3,
    id: "TC-PWD-04",
    technique: "BVA Upper Valid",
    kind: "valid",
    input: "20-char string",
    len: "20 chars",
    expected: "Accepted · Upper boundary valid (PASS)",
  },
  {
    step: 3,
    id: "TC-PWD-05",
    technique: "BVA Upper Invalid",
    kind: "invalid",
    input: "21-char string",
    len: "21 chars",
    expected: `Blocked: "Password must be 8–20 characters" (PASS)`,
  },
  {
    step: 4,
    id: "TC-PWD-06",
    technique: "Extra Invalid",
    kind: "invalid",
    input: `"        "`,
    len: "8 spaces",
    expected: "Blocked · Space-only password rejected (PASS)",
  },
];

export function Slide09() {
  const on = useOn();

  return (
    <Frame
      n={9}
      eyebrow="Walkthrough · Part 2 · Password Length (8–20 chars)"
      title={
        <>
          Walkthrough 2: <span className="hl">Password Length</span> Test Cases
        </>
      }
      bn="8–20 chars থেকে সরাসরি ৬টা executable Test Case (TC-PWD-01–06)"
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
            padding: "14px 24px",
            background: "var(--bg-deep)",
            borderBottom: "1px solid var(--gray-line)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <IconBadge icon={TableProperties} size="sm" tone="blue" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 700, color: "var(--cream)" }}>
              EP_BVA_Walkthrough.sheet
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "16px",
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: "8px",
                background: "var(--blue-bg)",
                color: "var(--blue)",
                border: "1px solid var(--blue-border)",
              }}
            >
              Tab: Password Length (8–20)
            </span>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)" }}>
            Each Invalid = Separate Test Case
          </span>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "var(--bg-card-2)", borderBottom: "1px solid var(--gray-line)" }}>
              {["TC ID", "Technique", "Test Input (Length)", "Expected Result"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "15px 20px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "18px",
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
            {PWD_ROWS.map((row) => {
              const visible = on(row.step);
              const isValid = row.kind === "valid";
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
                  <td
                    style={{
                      padding: "21px 20px",
                      fontFamily: "var(--font-mono)",
                      fontSize: "20px",
                      fontWeight: 800,
                      color: "var(--cream)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.id}
                  </td>
                  <td style={{ padding: "21px 20px", whiteSpace: "nowrap" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "16px",
                        fontWeight: 800,
                        padding: "5px 12px",
                        borderRadius: "8px",
                        background: isValid ? "var(--blue-bg)" : "var(--red-bg)",
                        color: isValid ? "var(--blue)" : "var(--red)",
                        border: isValid ? "1px solid var(--blue-border)" : "1px solid var(--red-border)",
                      }}
                    >
                      {row.technique}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: "21px 20px",
                      fontFamily: "var(--font-mono)",
                      fontSize: "20px",
                      color: "var(--cream)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <span style={{ fontWeight: 800 }}>{row.input}</span>{" "}
                    <span style={{ color: "var(--accent)", fontSize: "18px" }}>({row.len})</span>
                  </td>
                  <td
                    style={{
                      padding: "21px 20px",
                      fontFamily: "var(--font-display)",
                      fontSize: "20px",
                      color: "var(--cream)",
                      lineHeight: 1.35,
                    }}
                  >
                    {row.expected}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Chip on={on(4)} tone="green">
        মাত্র ৬টা Test Case-এই পুরো Password Length (8–20 chars) rock-solid — সাথে 8 spaces trap-ও covered!
      </Chip>
    </Frame>
  );
}
