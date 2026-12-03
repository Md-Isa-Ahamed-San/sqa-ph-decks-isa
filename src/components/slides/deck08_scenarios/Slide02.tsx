"use client";

import React from "react";
import { CheckCircle2, AlertTriangle } from "lucide-react";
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
        eyebrow="Core Concept · Map First"
        title={
          <>
            <span className="hl">Test Scenario</span> কী, আর কেন আগে বানাই?
          </>
        }
        bn="আগে ১০ মিনিটের map, যাতে কোনো flow বাদ না পড়ে"
      />

      <ImageSlot
        filename="d08_s02_1.png"
        alt="2D animated split scene contrasting Nadia happily mapping four checkout zones on a whiteboard with teammates on the left versus Nadia exhausted behind a giant paper stack with a dropped payment sheet on the floor on the right"
        style={{ left: "50%", top: "212px", transform: "translateX(-50%)" }}
      >
        <Pin
          x={25}
          y={10}
          w={560}
          on={on(1)}
          title="Test Scenario · What to test"
          sub="১ লাইনের high-level map (ISTQB: Test Condition)"
          tone="card-blue"
        />

        <Pin
          x={75}
          y={10}
          w={560}
          on={on(2)}
          title="Why Map First? Catch Missed Flows"
          sub="সোজা ৫০ Case লিখলে বড় ছবি হারায় ও bug বাদ পড়ে"
          tone="card-red"
        />

        {/* Bottom empty-zone summary pills (full-width 2-slot row avoids left:75% shrink-to-fit squeeze) */}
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
            className={stepCls(on(1), "card card-blue")}
            style={{
              padding: "12px 24px",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "var(--bg-card)",
            }}
          >
            <span style={{ display: "inline-flex", flexShrink: 0 }}>
              <Icon icon={CheckCircle2} size="sm" tone="blue" />
            </span>
            <span className="bangla" style={{ fontSize: "20px", fontWeight: 600, color: "var(--cream)", whiteSpace: "nowrap" }}>
              Click steps এখনো না — আগে পুরো map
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
              <Icon icon={AlertTriangle} size="sm" tone="accent" />
            </span>
            <span className="bangla" style={{ fontSize: "20px", fontWeight: 600, color: "var(--cream)", whiteSpace: "nowrap" }}>
              ১০ মিনিটের map → PO ও Lead এক নজরে দেখে
            </span>
          </div>
        </div>
      </ImageSlot>
    </div>
  );
}
