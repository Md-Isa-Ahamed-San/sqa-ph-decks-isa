"use client";

import React from "react";
import { Map, Navigation } from "lucide-react";
import { ImageHeader, ImageSlot, Pin, Icon, stepCls, useOn } from "./shared";

export function Slide03() {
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
        n={3}
        eyebrow="Key Difference · Interview Favorite"
        title={
          <>
            <span className="hl">Test Scenario</span> বনাম <span className="hl">Test Case</span>
          </>
        }
        bn="Map বলে কী test করব, GPS বলে কীভাবে"
      />

      <ImageSlot
        filename="d08_s03_1.png"
        alt="2D animated split scene contrasting Nadia and friends viewing a Cox's Bazar road map at a sunset tea stall on the left against Nadia following turn-by-turn GPS steps on her phone inside a night bus on the right"
        style={{ left: "50%", top: "212px", transform: "translateX(-50%)" }}
      >
        <Pin
          x={25}
          y={10}
          w={560}
          on={on(1)}
          title="Test Scenario · What to test"
          sub="Trip-এর Map · ১ লাইন · Requirement থেকে · Fast"
          tone="card-blue"
        />

        <Pin
          x={75}
          y={10}
          w={560}
          on={on(2)}
          title="Test Case · How to test"
          sub="Turn-by-Turn GPS · Steps, Data, Expected Result"
          tone="card-purple"
        />

        {/* Bottom contrast chips in lower empty zone (full-width 2-slot row avoids left:75% squeeze) */}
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
              <Icon icon={Map} size="sm" tone="blue" />
            </span>
            <span className="bangla" style={{ fontSize: "20px", fontWeight: 600, color: "var(--cream)", whiteSpace: "nowrap" }}>
              High-level · কম সময় · Coverage Review
            </span>
          </div>

          <div
            className={stepCls(on(2), "card card-purple")}
            style={{
              padding: "12px 24px",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "var(--bg-card)",
            }}
          >
            <span style={{ display: "inline-flex", flexShrink: 0 }}>
              <Icon icon={Navigation} size="sm" tone="accent" />
            </span>
            <span className="bangla" style={{ fontSize: "20px", fontWeight: 600, color: "var(--cream)", whiteSpace: "nowrap" }}>
              Preconditions · Exact Data · Pass / Fail
            </span>
          </div>
        </div>
      </ImageSlot>
    </div>
  );
}
