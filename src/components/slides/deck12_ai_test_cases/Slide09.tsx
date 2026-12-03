"use client";

import React from "react";
import { TableProperties } from "lucide-react";
import { Chip, Frame, IconBadge, useOn } from "./shared";

interface SuiteRow {
  step: number;
  id: string;
  title: string;
  priority: "High" | "Medium";
  data: string;
  expected: string;
  ac: string;
  source: "AI Refined" | "Human BVA" | "Human State";
}

const ROWS: SuiteRow[] = [
  {
    step: 1,
    id: "TC-LOG-01",
    title: "Valid Login",
    priority: "High",
    data: "rahim@test.com / Pass@123",
    expected: "Redirects to Dashboard",
    ac: "AC-1",
    source: "AI Refined",
  },
  {
    step: 1,
    id: "TC-LOG-02",
    title: "Invalid Password (Single)",
    priority: "High",
    data: "rahim@test.com / Wrong@123",
    expected: `"Invalid email or password"`,
    ac: "AC-2",
    source: "AI Refined",
  },
  {
    step: 1,
    id: "TC-LOG-03",
    title: "Unregistered Email",
    priority: "Medium",
    data: "unknown@test.com / Pass@123",
    expected: `"Invalid email or password"`,
    ac: "AC-2",
    source: "AI Refined",
  },
  {
    step: 2,
    id: "TC-LOG-04",
    title: "4th Failed Attempt (BVA)",
    priority: "High",
    data: "rahim@test.com / Wrong@1 (×4)",
    expected: "Error shown · NOT locked",
    ac: "AC-3",
    source: "Human BVA",
  },
  {
    step: 2,
    id: "TC-LOG-05",
    title: "5th Failed Attempt Lockout",
    priority: "High",
    data: "rahim@test.com / Wrong@1 (×5)",
    expected: "Locked for 15 minutes",
    ac: "AC-3",
    source: "AI Refined",
  },
  {
    step: 3,
    id: "TC-LOG-06",
    title: "Valid Login While Locked",
    priority: "High",
    data: "rahim@test.com / Pass@123",
    expected: "Blocked until 15 min ends",
    ac: "AC-3",
    source: "Human State",
  },
];

export function Slide09() {
  const on = useOn();

  return (
    <Frame
      n={9}
      eyebrow="Walkthrough · Part 2 · Traceable Test Suite"
      title={
        <>
          Refined &amp; Verified <span className="hl">6-Case Login Suite</span>
        </>
      }
      bn="HITL Gate পার হয়ে Production-Ready Test Cases (TC-LOG-01..06 · AC Traceable)"
    >
      {/* Special Form #3: Traceable Production-Ready Test Case Sheet */}
      <div
        className="card reveal d3"
        style={{
          padding: 0,
          overflow: "hidden",
          border: "1px solid rgba(var(--accent-rgb), 0.35)",
          width: "100%",
        }}
      >
        <div
          style={{
            padding: "17px 24px",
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
              Login_HITL_Verified.sheet
            </span>
            <span
              style={{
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
              6 Verified Cases · AC-1..AC-3
            </span>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)" }}>
            0 Hallucinations · BVA &amp; State Covered
          </span>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "var(--bg-card-2)", borderBottom: "1px solid var(--gray-line)" }}>
              {["TC ID", "Title", "Priority", "Test Data", "Expected Result", "AC"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "14px 18px",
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
            {ROWS.map((r) => {
              const visible = on(r.step);
              const isHumanAdded = r.source !== "AI Refined";
              return (
                <tr
                  key={r.id}
                  style={{
                    borderBottom: "1px solid var(--gray-line)",
                    opacity: visible ? 1 : 0.16,
                    background: isHumanAdded && visible ? "rgba(var(--accent-rgb), 0.08)" : "transparent",
                    transition: "opacity 0.35s ease, background 0.35s ease",
                  }}
                >
                  <td style={{ padding: "19px 18px", fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 800, color: "var(--accent)", whiteSpace: "nowrap" }}>
                    {r.id}
                  </td>
                  <td style={{ padding: "19px 18px", fontFamily: "var(--font-display)", fontSize: "19px", fontWeight: 700, color: "var(--cream)" }}>
                    {r.title}
                  </td>
                  <td style={{ padding: "19px 18px", whiteSpace: "nowrap" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "15px",
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: "8px",
                        background: r.priority === "High" ? "var(--red-bg)" : "var(--blue-bg)",
                        color: r.priority === "High" ? "var(--red)" : "var(--blue)",
                        border: `1px solid ${r.priority === "High" ? "var(--red-border)" : "var(--blue-border)"}`,
                      }}
                    >
                      {r.priority}
                    </span>
                  </td>
                  <td style={{ padding: "15px 18px", fontFamily: "var(--font-mono)", fontSize: "18px", color: "var(--cream-muted)" }}>
                    {r.data}
                  </td>
                  <td style={{ padding: "15px 18px", fontFamily: "var(--font-display)", fontSize: "19px", color: "var(--cream)" }}>
                    {r.expected}
                  </td>
                  <td style={{ padding: "15px 18px", whiteSpace: "nowrap" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "15px",
                        fontWeight: 800,
                        padding: "4px 10px",
                        borderRadius: "8px",
                        background: isHumanAdded ? "var(--purple-bg)" : "var(--bg-deep)",
                        color: isHumanAdded ? "var(--accent)" : "var(--cream-muted)",
                        border: `1px solid ${isHumanAdded ? "var(--purple-border)" : "var(--gray-line)"}`,
                      }}
                    >
                      {r.ac}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Chip on={on(3)} tone="purple">
        Highlight করা <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}>TC-LOG-04</span> আর{" "}
        <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}>TC-LOG-06</span> যোগ করেছে Human QA—এই দুটোই interview-ready difference!
      </Chip>
    </Frame>
  );
}
