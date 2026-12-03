"use client";

import React from "react";
import { Tag, Settings2, Database, ListOrdered, CheckCircle2 } from "lucide-react";
import { Chip, Frame, Icon, IconBadge, stepCls, useOn } from "./shared";

export function Slide03() {
  const on = useOn();

  return (
    <Frame
      n={3}
      eyebrow="Standard Template · Interview Favorite"
      title={
        <>
          ৬টা <span className="hl">Essential Attribute</span> (TC-LOG-03)
        </>
      }
      bn="Login 5-attempt lockout দিয়ে প্রতিটা field হাতে-কলমে"
    >
      {/* Special Form #1: Annotated Test Case Blueprint Breakdown */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
        {/* Step 1: Zone 1 — Identity (1. ID + 2. Title) */}
        <div
          className={stepCls(on(1), "card card-purple")}
          style={{
            padding: "22px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px", flex: 1, minWidth: 0 }}>
            <IconBadge icon={Tag} size="lg" tone="accent" />
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "16px",
                    fontWeight: 700,
                    padding: "4px 12px",
                    borderRadius: "8px",
                    background: "var(--bg-deep)",
                    color: "var(--accent)",
                    border: "1px solid var(--purple-border)",
                  }}
                >
                  1. ID: TC-LOG-03
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "16px",
                    fontWeight: 700,
                    padding: "4px 12px",
                    borderRadius: "8px",
                    background: "var(--bg-deep)",
                    color: "var(--blue)",
                    border: "1px solid var(--gray-line)",
                  }}
                >
                  REQ-LOG-02
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "16px",
                    fontWeight: 700,
                    padding: "4px 12px",
                    borderRadius: "8px",
                    background: "var(--orange-bg)",
                    color: "var(--orange)",
                    border: "1px solid var(--orange-border)",
                  }}
                >
                  Negative · P1
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "26px", fontWeight: 700, color: "var(--cream)" }}>
                <span style={{ color: "var(--accent)", marginRight: "10px" }}>2. Title:</span>
                Verify account locks for 15 minutes after 5 failed login attempts
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Zone 2 — Setup (3. Preconditions + 4. Test Data) */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px", width: "100%" }}>
          <div
            className={stepCls(on(2), "card card-blue")}
            style={{ padding: "24px 26px", minHeight: "184px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px" }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <IconBadge icon={Settings2} size="md" tone="blue" />
                <span className="card-title" style={{ fontSize: "26px", color: "var(--blue)" }}>
                  3. Preconditions
                </span>
              </div>
              <span
                className="bangla"
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  padding: "4px 12px",
                  borderRadius: "999px",
                  background: "var(--bg-deep)",
                  color: "var(--orange)",
                  border: "1px solid var(--orange-border)",
                }}
              >
                শুরুর state, Step না!
              </span>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "22px", color: "var(--cream)", lineHeight: 1.45 }}>
              Account <code style={{ fontFamily: "var(--font-mono)", color: "var(--blue)" }}>rahim@test.com</code> is registered, active, logged out (failed count = 0).
            </div>
          </div>

          <div
            className={stepCls(on(2), "card card-blue")}
            style={{ padding: "24px 26px", minHeight: "184px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px" }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <IconBadge icon={Database} size="md" tone="blue" />
                <span className="card-title" style={{ fontSize: "26px", color: "var(--blue)" }}>
                  4. Test Data
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "16px",
                  fontWeight: 700,
                  padding: "4px 12px",
                  borderRadius: "999px",
                  background: "var(--bg-deep)",
                  color: "var(--blue)",
                  border: "1px solid var(--blue-border)",
                }}
              >
                EXACT VALUES
              </span>
            </div>
            <div
              style={{
                padding: "14px 18px",
                borderRadius: "12px",
                background: "var(--bg-deep)",
                border: "1px solid var(--gray-line)",
                fontFamily: "var(--font-mono)",
                fontSize: "20px",
                color: "var(--cream)",
                lineHeight: 1.5,
              }}
            >
              Email: <span style={{ color: "var(--accent)" }}>rahim@test.com</span> · Pass:{" "}
              <span style={{ color: "var(--red)" }}>Wrong@123</span> (×5)
            </div>
          </div>
        </div>

        {/* Step 3: Zone 3 — Action & Verification (5. Steps + 6. Expected Result) */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px", width: "100%" }}>
          <div
            className={stepCls(on(3), "card card-orange")}
            style={{ padding: "24px 26px", minHeight: "194px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <IconBadge icon={ListOrdered} size="md" tone="orange" />
              <span className="card-title" style={{ fontSize: "26px", color: "var(--orange)" }}>
                5. Test Steps
              </span>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "21px", color: "var(--cream)", lineHeight: 1.5 }}>
              1. Open <code style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}>/login</code> → 2. Enter email &amp;{" "}
              <code style={{ fontFamily: "var(--font-mono)", color: "var(--red)" }}>Wrong@123</code> → 3. Click{" "}
              <strong>Login</strong> (repeat 5 times total).
            </div>
          </div>

          <div
            className={stepCls(on(3), "card card-green")}
            style={{ padding: "24px 26px", minHeight: "194px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px" }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <IconBadge icon={CheckCircle2} size="md" tone="accent" />
                <span className="card-title" style={{ fontSize: "26px", color: "var(--accent)" }}>
                  6. Expected Result
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "16px",
                  fontWeight: 700,
                  padding: "4px 12px",
                  borderRadius: "999px",
                  background: "var(--bg-deep)",
                  color: "var(--accent)",
                  border: "1px solid var(--purple-border)",
                }}
              >
                MEASURABLE
              </span>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "21px", color: "var(--cream)", lineHeight: 1.45 }}>
              5th attempt blocks login &amp; shows exact message:{" "}
              <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}>
                &quot;Account locked. Try again in 15 minutes.&quot;
              </span>
            </div>
          </div>
        </div>
      </div>

      <Chip on={on(3)} tone="purple">
        <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
          <Icon icon={CheckCircle2} size="sm" tone="accent" />
          এই ৬টা Essential Attribute ছাড়া Test Case কখনোই repeatable হয় না!
        </span>
      </Chip>
    </Frame>
  );
}
