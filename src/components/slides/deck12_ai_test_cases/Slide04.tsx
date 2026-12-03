"use client";

import React from "react";
import { FileCheck2, ShieldAlert, LockKeyhole } from "lucide-react";
import { Frame, IconBadge, stepCls, useOn } from "./shared";

const ACS = [
  { id: "AC-1", rule: "Valid rahim@test.com + Pass@123 → Redirect to Dashboard", tone: "var(--green)" },
  { id: "AC-2", rule: `Wrong email or password → Show "Invalid email or password"`, tone: "var(--blue)" },
  { id: "AC-3", rule: "5 consecutive failed attempts → Lock account for 15 minutes", tone: "var(--orange)" },
];

export function Slide04() {
  const on = useOn();

  return (
    <Frame
      n={4}
      eyebrow="Grounding & Data Privacy"
      title={
        <>
          User Stories, AC &amp; <span className="hl">Shadow AI Rules</span>
        </>
      }
      bn="Exact AC দিন, কিন্তু Public AI-তে Real Data কখনোই না"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1.08fr 1fr", gap: "26px", width: "100%", alignItems: "stretch" }}>
        {/* Left: Sanitized Login Story & AC-1..AC-3 (Step 1) */}
        <div
          className={stepCls(on(1), "card card-blue")}
          style={{
            padding: "38px 36px",
            minHeight: "620px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "22px" }}>
              <IconBadge icon={FileCheck2} size="lg" tone="blue" />
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--blue)", fontWeight: 700 }}>
                  STEP 1 · SANITIZED INPUT
                </div>
                <div className="card-title" style={{ fontSize: "30px" }}>
                  Login Story &amp; AC-1..AC-3
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {ACS.map((ac) => (
                <div
                  key={ac.id}
                  style={{
                    background: "var(--bg-deep)",
                    border: "1px solid var(--gray-line)",
                    borderLeft: `4px solid ${ac.tone}`,
                    borderRadius: "12px",
                    padding: "18px 20px",
                  }}
                >
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "17px", fontWeight: 800, color: ac.tone, marginBottom: "6px" }}>
                    {ac.id}
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "22px", color: "var(--cream)", lineHeight: 1.45 }}>
                    {ac.rule}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bangla" style={{ fontSize: "21px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
            প্রতিটা AC আলাদা করে দিলে AI সব condition ধরে Test Case বানাতে পারে।
          </div>
        </div>

        {/* Right: 2 Privacy & Grounding Guardrail Cards (Steps 2 & 3) */}
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            className={stepCls(on(2), "card card-red")}
            style={{
              flex: 1,
              padding: "32px 34px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "14px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <IconBadge icon={ShieldAlert} size="lg" tone="red" />
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--red)", fontWeight: 700 }}>
                  STEP 2 · SHADOW AI RISK
                </div>
                <div className="card-title" style={{ fontSize: "28px", color: "var(--red)" }}>
                  Never Paste Real PII or Secrets
                </div>
              </div>
            </div>
            <div className="bangla" style={{ fontSize: "23px", color: "var(--cream)", lineHeight: 1.55 }}>
              Public AI tool-এ কখনোই company-র confidential spec, API key, বা real user-এর email-password দেবেন না—এতে data leak হয়।
            </div>
          </div>

          <div
            className={stepCls(on(3), "card card-purple")}
            style={{
              flex: 1,
              padding: "32px 34px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "14px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <IconBadge icon={LockKeyhole} size="lg" tone="accent" />
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--accent)", fontWeight: 700 }}>
                  STEP 3 · SAFE CONSTRAINT
                </div>
                <div className="card-title" style={{ fontSize: "28px" }}>
                  Dummy Data + Strict Boundary
                </div>
              </div>
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "19px",
                color: "var(--accent)",
                background: "var(--bg-deep)",
                border: "1px solid var(--gray-line)",
                borderRadius: "10px",
                padding: "12px 16px",
              }}
            >
              &quot;Strictly follow these ACs. Do not invent features.&quot;
            </div>
            <div className="bangla" style={{ fontSize: "22px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
              সবসময় <span style={{ fontFamily: "var(--font-mono)", color: "var(--cream)" }}>rahim@test.com</span>-এর মতো dummy data আর strict constraint দিন।
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
