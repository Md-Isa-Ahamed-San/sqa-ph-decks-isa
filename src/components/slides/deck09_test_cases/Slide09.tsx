"use client";

import React from "react";
import { TableProperties } from "lucide-react";
import { Chip, Frame, IconBadge, useOn } from "./shared";

interface SheetRow {
  step: number;
  id: string;
  req: string;
  title: string;
  type: "Positive" | "Negative";
  priority: "P0" | "P1" | "P2";
  data: string;
  expected: string;
}

const REG_ROWS: SheetRow[] = [
  {
    step: 1,
    id: "TC-REG-01",
    req: "REQ-REG-01",
    title: "Verify new user registration with valid details",
    type: "Positive",
    priority: "P0",
    data: "Karim · karim@test.com · Strong@123",
    expected: `"Registration successful" → redirect /login`,
  },
  {
    step: 2,
    id: "TC-REG-02",
    req: "REQ-REG-01",
    title: "Verify registration blocks duplicate email",
    type: "Negative",
    priority: "P1",
    data: "Rahim · rahim@test.com · Strong@123",
    expected: `Blocked: "Email already registered" (PASS)`,
  },
  {
    step: 3,
    id: "TC-REG-03",
    req: "REQ-REG-01",
    title: "Verify registration rejects weak password (<8)",
    type: "Negative",
    priority: "P2",
    data: "Karim · new@test.com · 1234",
    expected: `Blocked: "Password must be at least 8 characters"`,
  },
];

const PRIORITY_STYLE: Record<SheetRow["priority"], { bg: string; fg: string; border: string }> = {
  P0: { bg: "var(--red-bg)", fg: "var(--red)", border: "var(--red-border)" },
  P1: { bg: "var(--orange-bg)", fg: "var(--orange)", border: "var(--orange-border)" },
  P2: { bg: "var(--blue-bg)", fg: "var(--blue)", border: "var(--blue-border)" },
};

export function Slide09() {
  const on = useOn();

  return (
    <Frame
      n={9}
      eyebrow="Walkthrough · Part 1 · Google Sheets"
      title={
        <>
          User <span className="hl">Registration</span> Test Cases (REQ-REG-01)
        </>
      }
      bn="Google Sheets standard template-এ Farhan-এর ৩টা Registration case"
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
        {/* Sheet Toolbar Strip */}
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
              Standard_Test_Case_Suite.sheet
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
              Tab: Registration
            </span>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)" }}>
            Precondition: User on /register
          </span>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "var(--bg-card-2)", borderBottom: "1px solid var(--gray-line)" }}>
              {["TC ID", "Req ID", "Title", "Type / P", "Test Data", "Expected Result"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "18px 18px",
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
            {REG_ROWS.map((row) => {
              const visible = on(row.step);
              const pStyle = PRIORITY_STYLE[row.priority];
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
                  <td style={{ padding: "40px 18px", fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 800, color: "var(--cream)", whiteSpace: "nowrap" }}>
                    {row.id}
                  </td>
                  <td style={{ padding: "40px 18px", fontFamily: "var(--font-mono)", fontSize: "19px", fontWeight: 700, color: "var(--blue)", whiteSpace: "nowrap" }}>
                    {row.req}
                  </td>
                  <td style={{ padding: "40px 18px", fontFamily: "var(--font-display)", fontSize: "21px", fontWeight: 600, color: "var(--cream)", lineHeight: 1.4 }}>
                    {row.title}
                  </td>
                  <td style={{ padding: "40px 18px", whiteSpace: "nowrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "16px",
                          fontWeight: 700,
                          padding: "5px 11px",
                          borderRadius: "8px",
                          background: "var(--bg-deep)",
                          color: row.type === "Positive" ? "var(--accent)" : "var(--red)",
                          border: "1px solid var(--gray-line)",
                        }}
                      >
                        {row.type}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "16px",
                          fontWeight: 800,
                          padding: "5px 11px",
                          borderRadius: "8px",
                          background: pStyle.bg,
                          color: pStyle.fg,
                          border: `1px solid ${pStyle.border}`,
                        }}
                      >
                        {row.priority}
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: "40px 18px", fontFamily: "var(--font-mono)", fontSize: "19px", color: "var(--cream-muted)", lineHeight: 1.45 }}>
                    {row.data}
                  </td>
                  <td style={{ padding: "40px 18px", fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--cream)", lineHeight: 1.45 }}>
                    {row.expected}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Chip on={on(3)} tone="green">
        REQ-REG-01: ১টা Positive (P0) + ২টা Negative (P1, P2) · Duplicate email-এ error দেখানো মানেই PASS!
      </Chip>
    </Frame>
  );
}
