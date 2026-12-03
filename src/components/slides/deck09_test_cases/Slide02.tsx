"use client";

import React from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { ImageHeader, ImageSlot, Pin, Icon, stepCls, useOn } from "./shared";

export function Slide02() {
  const on = useOn();

  return (
    <div
      className="slide-pad"
      style={{
        paddingTop: "var(--slide-pad-top, 72px)",
        paddingBottom: "var(--slide-pad-bottom, 140px)",
        paddingLeft: "var(--slide-pad-x, 100px)",
        paddingRight: "var(--slide-pad-x, 100px)",
      }}
    >
      <ImageHeader
        n={2}
        eyebrow="Core Concept · Repeatability"
        title={
          <>
            Professional Test Case-এর <span className="hl">৩টা Zone</span>
          </>
        }
        bn="যেকোনো QA চালিয়ে যেন ঠিক একই Pass/Fail result পায়"
      />

      <ImageSlot
        filename="d09_s02_1.png"
        alt="2D animated split scene contrasting a confused QA holding a vague yellow sticky note in front of a login screen on the left against the same QA happily executing a structured three-zone test case sheet while Farhan gives a thumbs up on the right"
        style={{ left: "50%", top: "212px", transform: "translateX(-50%)" }}
      >
        <Pin
          x={25}
          y={6.5}
          w={560}
          on={on(1)}
          title="Vague 1-Line Note · Avoid"
          sub={`"Login ঠিক আছে" — অন্য QA চালাতে পারে না`}
          tone="card-red"
        />

        <Pin
          x={75}
          y={6.5}
          w={560}
          on={on(2)}
          title="3-Zone Standard Blueprint"
          sub="Identity · Setup & Execution · Verification"
          tone="card-blue"
        />

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: "16px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            justifyItems: "center",
            zIndex: 2,
          }}
        >
          <div
            className={stepCls(on(1), "card card-red")}
            style={{
              padding: "12px 24px",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "var(--bg-card)",
            }}
          >
            <span style={{ display: "inline-flex", flexShrink: 0 }}>
              <Icon icon={AlertTriangle} size="sm" tone="red" />
            </span>
            <span className="bangla" style={{ fontSize: "20px", fontWeight: 600, color: "var(--cream)", whiteSpace: "nowrap" }}>
              কোন email? কী দেখলে Pass? কিছুই লেখা নেই
            </span>
          </div>

          <div
            className={stepCls(on(2), "card card-green")}
            style={{
              padding: "12px 24px",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "var(--bg-card)",
            }}
          >
            <span style={{ display: "inline-flex", flexShrink: 0 }}>
              <Icon icon={CheckCircle2} size="sm" tone="accent" />
            </span>
            <span className="bangla" style={{ fontSize: "20px", fontWeight: 600, color: "var(--cream)", whiteSpace: "nowrap" }}>
              Actual Result ও Pass/Fail ফাঁকা থাকে Execution পর্যন্ত
            </span>
          </div>
        </div>
      </ImageSlot>
    </div>
  );
}
