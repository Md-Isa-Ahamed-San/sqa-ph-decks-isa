"use client";

import React from "react";
import { Terminal, Trash2, Wrench, PlusSquare } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn } from "./shared";

const PROMPT_LINES = [
  { key: "Role", val: "Senior SQA Engineer" },
  { key: "Context", val: "Login (Email, Password, Login btn) · Out of Scope: Forgot Password" },
  { key: "Criteria", val: "AC-1 Valid rahim@test.com / Pass@123 · AC-2 Error · AC-3 5 failed = 15m lock" },
  { key: "Format", val: "Table: TC ID | Title | Priority | Test Data | Expected | AC" },
];

export function Slide08() {
  const on = useOn();

  return (
    <Frame
      n={8}
      eyebrow="Walkthrough · Part 1 · Prompt → Raw AI Draft"
      title={
        <>
          Login Prompt → <span className="hl">Spotting 3 Raw Flaws</span>
        </>
      }
      bn="Sanitized R-C-C-F Prompt দিয়ে আসা Raw AI Draft-এ HITL scan-এর ৩টা verdict"
    >
      <div style={{ display: "grid", gridTemplateColumns: "0.95fr 1.15fr", gap: "26px", width: "100%", alignItems: "stretch" }}>
        {/* Left: Sanitized Login R-C-C-F Prompt Card (Step 1) */}
        <div
          className={stepCls(on(1), "card card-blue")}
          style={{
            padding: "32px 34px",
            minHeight: "560px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "18px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <IconBadge icon={Terminal} size="lg" tone="blue" />
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 700, color: "var(--blue)" }}>
                  STEP 1 · INPUT PROMPT
                </div>
                <div className="card-title" style={{ fontSize: "28px" }}>
                  Sanitized R-C-C-F Prompt
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {PROMPT_LINES.map((p) => (
                <div
                  key={p.key}
                  style={{
                    background: "var(--bg-deep)",
                    border: "1px solid var(--gray-line)",
                    borderRadius: "12px",
                    padding: "14px 18px",
                  }}
                >
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 800, color: "var(--accent)", marginBottom: "4px" }}>
                    {p.key}
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--cream)", lineHeight: 1.4 }}>
                    {p.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bangla" style={{ fontSize: "20px", color: "var(--cream-muted)", lineHeight: 1.45 }}>
            Out of scope বলার পরও AI draft-এ কী ভুল এল দেখুন →
          </div>
        </div>

        {/* Right: 3 Raw AI Draft Flaws with Action Verdicts (Steps 2 & 3) */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", justifyContent: "space-between" }}>
          <div
            className={stepCls(on(2), "card card-red")}
            style={{
              flex: 1,
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <IconBadge icon={Trash2} size="lg" tone="red" />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 800, color: "var(--cream)" }}>
                  AI-TC-03 · &quot;Click Forgot Password link&quot;
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "15px",
                    fontWeight: 800,
                    padding: "4px 12px",
                    borderRadius: "8px",
                    background: "var(--red-bg)",
                    color: "var(--red)",
                    border: "1px solid var(--red-border)",
                  }}
                >
                  DELETE
                </span>
              </div>
              <div className="bangla" style={{ fontSize: "21px", color: "var(--cream-muted)", lineHeight: 1.45 }}>
                <strong style={{ color: "var(--red)" }}>Phantom UI:</strong> Login page-এ Forgot Password নেই—সরাসরি বাদ!
              </div>
            </div>
          </div>

          <div
            className={stepCls(on(3), "card card-orange")}
            style={{
              flex: 1,
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <IconBadge icon={Wrench} size="lg" tone="orange" />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 800, color: "var(--cream)" }}>
                  AI-TC-04 · &quot;3 failed attempts locks account&quot;
                </span>
                <span
                  style={{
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
                  FIX → 5
                </span>
              </div>
              <div className="bangla" style={{ fontSize: "21px", color: "var(--cream-muted)", lineHeight: 1.45 }}>
                <strong style={{ color: "var(--orange)" }}>Wrong Rule:</strong> AC-3 বলছে 5 failed attempts, 3 না—ঠিক করে 5 করুন!
              </div>
            </div>
          </div>

          <div
            className={stepCls(on(3), "card card-purple")}
            style={{
              flex: 1,
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <IconBadge icon={PlusSquare} size="lg" tone="accent" />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 800, color: "var(--cream)" }}>
                  Missing: 4th Attempt BVA + Locked Login
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "15px",
                    fontWeight: 800,
                    padding: "4px 12px",
                    borderRadius: "8px",
                    background: "var(--purple-bg)",
                    color: "var(--accent)",
                    border: "1px solid var(--purple-border)",
                  }}
                >
                  ADD
                </span>
              </div>
              <div className="bangla" style={{ fontSize: "21px", color: "var(--cream-muted)", lineHeight: 1.45 }}>
                <strong style={{ color: "var(--accent)" }}>Blind Spots:</strong> 4th attempt (No Lock) ও lock অবস্থায় valid Pass@123 যোগ করুন!
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
