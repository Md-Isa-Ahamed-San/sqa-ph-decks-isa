"use client";

import React from "react";
import { LockOpen, ShieldCheck, KeyRound, ShieldAlert, CheckCircle2, ArrowRight } from "lucide-react";
import { Chip, Frame, Icon, IconBadge, stepCls, useOn } from "./shared";

export function Slide04() {
  const on = useOn();

  return (
    <Frame
      n={4}
      eyebrow="Test Coverage · Golden Rule"
      title={
        <>
          <span className="hl">Positive</span> বনাম <span className="hl">Negative</span> Test Case
        </>
      }
      bn="Valid flow-এর সাথে ভুল input-এ ঠিক বাধা দেওয়াও check করতে হয়"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", width: "100%" }}>
        {/* Step 1: Left — Positive (Happy Path) */}
        <div
          className={stepCls(on(1), "card card-blue")}
          style={{
            padding: "32px 32px",
            minHeight: "530px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <IconBadge icon={LockOpen} size="lg" tone="blue" />
                <div>
                  <div className="card-title" style={{ fontSize: "30px", color: "var(--blue)" }}>
                    Positive (Happy Path)
                  </div>
                  <div className="bangla" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>
                    Valid input দিয়ে ঠিক কাজ করা check
                  </div>
                </div>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "15px",
                  fontWeight: 800,
                  padding: "6px 14px",
                  borderRadius: "999px",
                  background: "var(--bg-deep)",
                  color: "var(--blue)",
                  border: "1px solid var(--blue-border)",
                  whiteSpace: "nowrap",
                }}
              >
                VALID INPUT
              </span>
            </div>

            {/* Coded Login Mock Card (Valid) */}
            <div
              style={{
                padding: "24px 26px",
                borderRadius: "16px",
                background: "var(--bg-deep)",
                border: "1px solid var(--blue-border)",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 700, color: "var(--cream-muted)" }}>
                  LOGIN INPUT
                </span>
                <Icon icon={KeyRound} size="md" tone="blue" />
              </div>

              <div
                style={{
                  padding: "14px 18px",
                  borderRadius: "10px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--gray-line)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "21px",
                  color: "var(--cream)",
                }}
              >
                rahim@test.com · <span style={{ color: "var(--blue)", fontWeight: 700 }}>Pass@123</span>
              </div>

              <div
                style={{
                  padding: "16px 18px",
                  borderRadius: "10px",
                  background: "var(--blue-bg)",
                  border: "1px solid var(--blue-border)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <Icon icon={ArrowRight} size="sm" tone="blue" />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 700, color: "var(--cream)" }}>
                  /dashboard · &quot;Welcome, Rahim&quot;
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "16px 20px",
              borderRadius: "12px",
              background: "var(--bg-deep)",
              border: "1px solid var(--blue-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Icon icon={CheckCircle2} size="md" tone="blue" />
              <span className="bangla" style={{ fontSize: "22px", fontWeight: 600, color: "var(--cream)" }}>
                Valid input ঠিকঠাক কাজ করেছে
              </span>
            </div>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "18px",
                fontWeight: 800,
                padding: "5px 14px",
                borderRadius: "8px",
                background: "var(--blue-bg)",
                color: "var(--blue)",
              }}
            >
              PASS
            </span>
          </div>
        </div>

        {/* Step 2: Right — Negative (Invalid Input) */}
        <div
          className={stepCls(on(2), "card card-purple")}
          style={{
            padding: "32px 32px",
            minHeight: "530px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <IconBadge icon={ShieldCheck} size="lg" tone="accent" />
                <div>
                  <div className="card-title" style={{ fontSize: "30px", color: "var(--accent)" }}>
                    Negative (Invalid Input)
                  </div>
                  <div className="bangla" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>
                    ভুল input-এ crash না করে ঠিক বাধা দেওয়া
                  </div>
                </div>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "15px",
                  fontWeight: 800,
                  padding: "6px 14px",
                  borderRadius: "999px",
                  background: "var(--bg-deep)",
                  color: "var(--red)",
                  border: "1px solid var(--red-border)",
                  whiteSpace: "nowrap",
                }}
              >
                WRONG INPUT
              </span>
            </div>

            {/* Coded Login Mock Card (Blocked) */}
            <div
              style={{
                padding: "24px 26px",
                borderRadius: "16px",
                background: "var(--bg-deep)",
                border: "1px solid var(--purple-border)",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 700, color: "var(--cream-muted)" }}>
                  LOGIN INPUT
                </span>
                <Icon icon={ShieldAlert} size="md" tone="red" />
              </div>

              <div
                style={{
                  padding: "14px 18px",
                  borderRadius: "10px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--gray-line)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "21px",
                  color: "var(--cream)",
                }}
              >
                rahim@test.com · <span style={{ color: "var(--red)", fontWeight: 700 }}>Wrong@123</span>
              </div>

              <div
                style={{
                  padding: "16px 18px",
                  borderRadius: "10px",
                  background: "var(--red-bg)",
                  border: "1px solid var(--red-border)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <Icon icon={ShieldCheck} size="sm" tone="red" />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 700, color: "var(--cream)" }}>
                  Stays /login · &quot;Invalid email or password&quot;
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "16px 20px",
              borderRadius: "12px",
              background: "var(--purple-bg)",
              border: "1px solid var(--purple-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Icon icon={CheckCircle2} size="md" tone="accent" />
              <span className="bangla" style={{ fontSize: "22px", fontWeight: 700, color: "var(--cream)" }}>
                Expected Error দেখানো মানেই PASS!
              </span>
            </div>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "18px",
                fontWeight: 800,
                padding: "5px 14px",
                borderRadius: "8px",
                background: "var(--bg-deep)",
                color: "var(--accent)",
                border: "1px solid var(--purple-border)",
              }}
            >
              PASS
            </span>
          </div>
        </div>
      </div>

      <Chip on={on(2)} tone="green">
        Interview Golden Rule: Negative Test Case-এ expected error message দেখানো মানেই PASS — Fail না!
      </Chip>
    </Frame>
  );
}
