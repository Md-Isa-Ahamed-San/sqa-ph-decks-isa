"use client";

import React from "react";
import { Table2, GitCommitHorizontal, ArrowRight } from "lucide-react";
import { Chip, Frame, Icon, IconBadge, stepCls, useOn } from "./shared";

export function Slide02() {
  const on = useOn();

  return (
    <Frame
      n={2}
      eyebrow="Beyond EP & BVA · When Simple Tests Fail"
      title={
        <>
          When Single-Field Tests <span className="hl">Aren&apos;t Enough</span>
        </>
      }
      bn="শুধু একটা field না—কখনো অনেক condition, কখনো আগের state!"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px", width: "100%", alignItems: "stretch" }}>
        {/* Step 1: Multiple Conditions → Decision Table */}
        <div
          className={stepCls(on(1), "card card-blue")}
          style={{
            minHeight: "535px",
            padding: "36px 38px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "24px" }}>
              <IconBadge icon={Table2} size="xl" tone="blue" />
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 800, color: "var(--blue)", marginBottom: "4px" }}>
                  TECHNIQUE 01 · MULTI-CONDITION LOGIC
                </div>
                <div className="card-title" style={{ fontSize: "32px" }}>
                  Decision Table Testing
                </div>
              </div>
            </div>

            <div
              style={{
                background: "var(--bg-deep)",
                border: "1px solid var(--gray-line)",
                borderRadius: "14px",
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                marginBottom: "22px",
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)", fontWeight: 700 }}>
                CHECKOUT DISCOUNT EXAMPLE
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
                {["Member?", "Cart ≥ 1000?", "Coupon?"].map((c) => (
                  <span
                    key={c}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "18px",
                      fontWeight: 700,
                      padding: "8px 14px",
                      borderRadius: "10px",
                      background: "var(--blue-bg)",
                      color: "var(--blue)",
                      border: "1px solid var(--blue-border)",
                    }}
                  >
                    {c}
                  </span>
                ))}
                <Icon icon={ArrowRight} size="md" tone="accent" />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "19px",
                    fontWeight: 800,
                    padding: "8px 16px",
                    borderRadius: "10px",
                    background: "var(--purple-bg)",
                    color: "var(--accent)",
                    border: "1px solid var(--purple-border)",
                  }}
                >
                  Discount %
                </span>
              </div>
            </div>
          </div>

          <div className="bangla" style={{ fontSize: "23px", color: "var(--cream)", lineHeight: 1.55 }}>
            একটার বেশি condition একসাথে মিলে result ঠিক করলে একটা field আলাদা করে test করে bug ধরা যায় না—তখন লাগে <strong style={{ color: "var(--blue)" }}>Decision Table</strong>।
          </div>
        </div>

        {/* Step 2: State History → State Transition */}
        <div
          className={stepCls(on(2), "card card-purple")}
          style={{
            minHeight: "535px",
            padding: "36px 38px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "24px" }}>
              <IconBadge icon={GitCommitHorizontal} size="xl" tone="accent" />
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 800, color: "var(--accent)", marginBottom: "4px" }}>
                  TECHNIQUE 02 · STATE &amp; HISTORY
                </div>
                <div className="card-title" style={{ fontSize: "32px" }}>
                  State Transition Testing
                </div>
              </div>
            </div>

            <div
              style={{
                background: "var(--bg-deep)",
                border: "1px solid var(--gray-line)",
                borderRadius: "14px",
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                marginBottom: "22px",
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)", fontWeight: 700 }}>
                LOGIN LOCKOUT EXAMPLE
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "18px",
                    fontWeight: 700,
                    padding: "8px 14px",
                    borderRadius: "10px",
                    background: "var(--green-bg)",
                    color: "var(--green)",
                    border: "1px solid var(--green-border)",
                  }}
                >
                  Active
                </span>
                <Icon icon={ArrowRight} size="md" tone="muted" />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "18px",
                    fontWeight: 700,
                    padding: "8px 14px",
                    borderRadius: "10px",
                    background: "var(--orange-bg)",
                    color: "var(--orange)",
                    border: "1px solid var(--orange-border)",
                  }}
                >
                  5 Failed Attempts
                </span>
                <Icon icon={ArrowRight} size="md" tone="muted" />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "18px",
                    fontWeight: 800,
                    padding: "8px 16px",
                    borderRadius: "10px",
                    background: "var(--red-bg)",
                    color: "var(--red)",
                    border: "1px solid var(--red-border)",
                  }}
                >
                  Locked
                </span>
              </div>
            </div>
          </div>

          <div className="bangla" style={{ fontSize: "23px", color: "var(--cream)", lineHeight: 1.55 }}>
            একই action আগের state বা history-র ওপর depend করে আলাদা behavior দেখালে লাগে <strong style={{ color: "var(--accent)" }}>State Transition Testing</strong>।
          </div>
        </div>
      </div>

      <Chip on={on(2)} tone="purple">
        EP ও BVA এক field-এর range দেখে; আর Decision Table + State Transition ধরে আসল business logic!
      </Chip>
    </Frame>
  );
}
