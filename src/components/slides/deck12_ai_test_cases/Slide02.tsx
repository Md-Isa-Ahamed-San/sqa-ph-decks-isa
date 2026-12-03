"use client";

import React from "react";
import { ImageHeader, ImageSlot, Pin, useOn } from "./shared";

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
        eyebrow="Role of GenAI in SQA"
        title={
          <>
            Fast Drafting Assistant, <span className="hl">Not a Test Oracle</span>
          </>
        }
        bn="AI শুধু Draft বানায়—Final Decision নেয় Human QA"
      />

      <ImageSlot
        filename="d12_s02_1.png"
        alt="Detailed 2D animated split office scene showing the white-and-cyan robot intern eagerly handing over a tall stack of draft sheets with a stopwatch on the left, while Tariq compares a draft against the Login screen holding back his approval stamp on the right"
        style={{ left: "50%", top: "212px", transform: "translateX(-50%)" }}
      >
        <Pin
          x={25}
          y={9}
          w={600}
          on={on(1)}
          title="1. Fast Drafting Assistant"
          sub="সেকেন্ডে ৩০+ draft Test Case ও brainstorming idea দেয়"
          tone="card-blue"
        />
        <Pin
          x={75}
          y={9}
          w={600}
          on={on(2)}
          title="2. Human QA = Final Judge (AI Oracle না)"
          sub="Verify ছাড়া copy-paste করলে review-তে reject হয়"
          tone="card-purple"
        />
      </ImageSlot>
    </div>
  );
}
