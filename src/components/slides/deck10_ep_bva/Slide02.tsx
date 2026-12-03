"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { ImageHeader, ImageSlot, Pin, Icon, stepCls, useOn } from "./shared";

const TECHNIQUES = [
  { label: "1. Equivalence Partitioning (EP)", focus: true },
  { label: "2. Boundary Value Analysis (BVA)", focus: true },
  { label: "3. Decision Table", focus: false },
  { label: "4. State Transition", focus: false },
];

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
        eyebrow="Black-Box Overview · ISTQB"
        title={
          <>
            Why <span className="hl">Black-Box</span> Test Design?
          </>
        }
        bn="সব input test করা অসম্ভব—তাই requirement দেখে smart technique"
      />

      <ImageSlot
        filename="d10_s02_1.png"
        alt="2D animated split scene contrasting Nabila overwhelmed by endless paper strips and empty coffee cups at night on the left against Nabila calmly testing a compact black-box sheet on the right"
        style={{ left: "50%", top: "212px", transform: "translateX(-50%)" }}
      >
        <Pin
          x={25}
          y={10}
          w={560}
          on={on(1)}
          title="Exhaustive Testing = Impossible"
          sub="Amount 100–5000 BDT: ৪,৯০১ Valid + অসীম Invalid!"
          tone="card-red"
        />

        <Pin
          x={75}
          y={10}
          w={560}
          on={on(2)}
          title="Smart Black-Box · Targeted Inputs"
          sub="Requirement দেখে কম case-এ maximum bug ধরা"
          tone="card-blue"
        />

        {/* Step 2: 4 Black-Box Techniques Bar centered cleanly in bottom dark band */}
        <div
          style={{
            position: "absolute",
            left: "20px",
            right: "20px",
            bottom: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2,
          }}
        >
          <div
            className={stepCls(on(2), "card card-blue")}
            style={{
              padding: "12px 22px",
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              background: "var(--bg-card)",
              flexWrap: "nowrap",
            }}
          >
            <Icon icon={Sparkles} size="sm" tone="blue" />
            {TECHNIQUES.map((t) => (
              <span
                key={t.label}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "17px",
                  fontWeight: t.focus ? 800 : 600,
                  padding: "6px 14px",
                  borderRadius: "8px",
                  background: t.focus ? "var(--purple-bg)" : "var(--bg-deep)",
                  color: t.focus ? "var(--accent)" : "var(--cream-muted)",
                  border: t.focus ? "1px solid var(--purple-border)" : "1px solid var(--gray-line)",
                  whiteSpace: "nowrap",
                  opacity: t.focus ? 1 : 0.72,
                }}
              >
                {t.label}
              </span>
            ))}
          </div>
        </div>
      </ImageSlot>
    </div>
  );
}
