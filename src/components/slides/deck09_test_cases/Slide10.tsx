"use client";

import React from "react";
import { TableProperties, CheckCircle2 } from "lucide-react";
import { Frame, Icon, IconBadge, stepCls, useOn } from "./shared";

interface SheetRow {
  step: number;
  id: string;
  req: string;
  title: string;
  type: "Positive" | "Negative";
  priority: "P0" | "P1";
  data: string;
  expected: string;
}

const LOGIN_ROWS: SheetRow[] = [
  {
    step: 1,
    id: "TC-LOG-01",
    req: "REQ-LOG-01",
    title: "Verify login with valid email & password",
    type: "Positive",
    priority: "P0",
    data: "rahim@test.com · Pass@123",
    expected: `Redirect /dashboard · "Welcome, Rahim"`,
  },
  {
    step: 2,
    id: "TC-LOG-02",
    req: "REQ-LOG-01",
    title: "Verify login fails with incorrect password",
    type: "Negative",
    priority: "P1",
    data: "rahim@test.com · Wrong@123",
    expected: `Stays /login · "Invalid email or password"`,
  },
  {
    step: 3,
    id: "TC-LOG-03",
    req: "REQ-LOG-02",
    title: "Verify account locks after 5 failed attempts",
    type: "Negative",
    priority: "P1",
    data: "rahim@test.com · Wrong@123 (×5)",
    expected: `5th try blocked 15m: "Account locked..."`,
  },
];

export function Slide10() {
  const on = useOn();

  return (
    <Frame
      n={10}
      eyebrow="Walkthrough · Part 2 · Google Sheets & RTM"
      title={
        <>
          User <span className="hl">Login</span> Test Cases ও Live <span className="hl">RTM Check</span>
        </>
      }
      bn="Login-এর ৩টা case আর পুরো suite-এর coverage ও priority balance"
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
            <IconBadge icon={TableProperties} size="sm" tone="blue" />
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
                background: "var(--blue-bg)",
                color: "var(--blue)",
                border: "1px solid var(--blue-border)",
              }}
            >
              Tab: Login
            </span>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)" }}>
            Precondition: rahim@test.com active &amp; logged out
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
            {LOGIN_ROWS.map((row) => {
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
                          background: row.priority === "P0" ? "var(--red-bg)" : "var(--orange-bg)",
                          color: row.priority === "P0" ? "var(--red)" : "var(--orange)",
                          border: row.priority === "P0" ? "1px solid var(--red-border)" : "1px solid var(--orange-border)",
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

      {/* Step 4: Live RTM Coverage & Priority Audit Bar */}
      <div
        className={stepCls(on(4), "card card-green")}
        style={{
          padding: "20px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Icon icon={CheckCircle2} size="md" tone="accent" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 800, color: "var(--accent)" }}>
            LIVE RTM AUDIT:
          </span>
          <span className="bangla" style={{ fontSize: "22px", fontWeight: 700, color: "var(--cream)" }}>
            ৩/৩ Requirement (100% Covered)
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          {[
            { label: "2 Positive · 4 Negative", color: "var(--blue)" },
            { label: "2 P0 · 3 P1 · 1 P2", color: "var(--orange)" },
            { label: "Zero Orphans", color: "var(--accent)" },
          ].map((pill) => (
            <span
              key={pill.label}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "17px",
                fontWeight: 700,
                padding: "6px 14px",
                borderRadius: "999px",
                background: "var(--bg-deep)",
                color: pill.color,
                border: "1px solid var(--gray-line)",
              }}
            >
              {pill.label}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}
