"use client";

import React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Chip, Frame, IconBadge, stepCls, useOn } from "./shared";

export function Slide03() {
  const on = useOn();

  return (
    <Frame
      n={3}
      eyebrow="Two Halves of a Requirement"
      title={
        <>
          <span className="hl">কী কাজ</span> করবে, আর <span className="hl">কেমনভাবে</span> করবে
        </>
      }
      bn="Login requirement-এর দুটো আলাদা ভাগ"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px", width: "100%" }}>
        {/* Left: Functional */}
        <div
          className={stepCls(on(1), "card card-green")}
          style={{ padding: "36px 34px", minHeight: "460px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "22px" }}>
              <IconBadge icon={CheckCircle2} size="xl" tone="accent" />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "16px",
                  fontWeight: 700,
                  padding: "8px 16px",
                  borderRadius: "999px",
                  background: "var(--green-bg)",
                  color: "var(--accent)",
                  border: "1px solid rgba(var(--accent-rgb), 0.35)",
                }}
              >
                WHAT IT DOES
              </span>
            </div>
            <div className="card-title" style={{ fontSize: "34px", marginBottom: "8px" }}>
              Functional Requirement
            </div>
            <div className="bangla" style={{ fontSize: "24px", color: "var(--cream-muted)", marginBottom: "26px" }}>
              Software ঠিক কী কাজ করবে?
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "var(--bg-deep)", borderRadius: "12px", padding: "18px 22px", border: "1px solid var(--gray-line)" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "21px", color: "var(--accent)", marginBottom: "4px" }}>
                rahim@test.com + Pass@123
              </div>
              <div className="bangla" style={{ fontSize: "23px", color: "var(--cream)" }}>
                সঠিক login দিলে Dashboard খুলবে
              </div>
            </div>
            <div style={{ background: "var(--bg-deep)", borderRadius: "12px", padding: "18px 22px", border: "1px solid var(--gray-line)" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "21px", color: "var(--orange)", marginBottom: "4px" }}>
                Wrong@999
              </div>
              <div className="bangla" style={{ fontSize: "23px", color: "var(--cream)" }}>
                ভুল password দিলে error message দেখাবে
              </div>
            </div>
          </div>
        </div>

        {/* Right: Non-Functional */}
        <div
          className={stepCls(on(2), "card card-blue")}
          style={{ padding: "36px 34px", minHeight: "460px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "22px" }}>
              <IconBadge icon={ShieldCheck} size="xl" tone="blue" />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "16px",
                  fontWeight: 700,
                  padding: "8px 16px",
                  borderRadius: "999px",
                  background: "var(--blue-bg)",
                  color: "var(--blue)",
                  border: "1px solid var(--blue-border)",
                }}
              >
                HOW WELL
              </span>
            </div>
            <div className="card-title" style={{ fontSize: "34px", marginBottom: "8px" }}>
              Non-Functional Requirement
            </div>
            <div className="bangla" style={{ fontSize: "24px", color: "var(--cream-muted)", marginBottom: "26px" }}>
              কাজটা কতটা ভালোভাবে করবে?
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ background: "var(--bg-deep)", borderRadius: "12px", padding: "16px 22px", border: "1px solid var(--gray-line)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <span className="bangla" style={{ fontSize: "23px", color: "var(--cream)" }}>
                ৩ সেকেন্ডের ভেতরে Dashboard load হবে
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 700, color: "var(--blue)", whiteSpace: "nowrap" }}>
                ≤ 3 sec
              </span>
            </div>
            <div style={{ background: "var(--bg-deep)", borderRadius: "12px", padding: "16px 22px", border: "1px solid var(--gray-line)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <span className="bangla" style={{ fontSize: "23px", color: "var(--cream)" }}>
                Password সবসময় masked থাকবে
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "20px", color: "var(--accent)", whiteSpace: "nowrap" }}>
                ••••••••
              </span>
            </div>
            <div style={{ background: "var(--bg-deep)", borderRadius: "12px", padding: "16px 22px", border: "1px solid var(--gray-line)" }}>
              <span className="bangla" style={{ fontSize: "23px", color: "var(--cream)" }}>
                Chrome ও mobile-এ ঠিকমতো চলবে
              </span>
            </div>
          </div>
        </div>
      </div>

      <Chip on={on(2)} tone="purple">
        Non-Functional লাইনে সবসময় measurable সংখ্যা বা clear rule থাকা দরকার — শুধু &ldquo;fast&rdquo; লিখলে test করা যায় না।
      </Chip>
    </Frame>
  );
}
