"use client";

import React from "react";
import { ImageHeader, ImageSlot, Pin, useOn } from "./shared";

export function Slide05() {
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
        n={5}
        eyebrow="Hallucination Control"
        title={
          <>
            3 Types of <span className="hl">AI Hallucinations</span>
          </>
        }
        bn="দেখতে খুব professional, কিন্তু বাস্তবে App বা AC-তে নেই"
      />

      <ImageSlot
        filename="d12_s05_1.png"
        alt="Detailed 2D animated scene of Tariq inspecting three pinned AI draft sheets on a corkboard with his magnifying glass to expose Phantom UI, Invented Rule, and Flawed Oracle while the sheepish robot intern looks on from the right"
        style={{ left: "50%", top: "212px", transform: "translateX(-50%)" }}
      >
        <Pin
          x={27}
          y={15}
          w={370}
          on={on(1)}
          title="1. Phantom UI"
          sub={`App-এ নেই ("Forgot Password")`}
          tone="card-red"
        />
        <Pin
          x={54}
          y={85}
          w={480}
          on={on(2)}
          title="2. Invented Rule"
          sub="AC-র সংখ্যা বদলে ফেলা (5 → 3 attempts)"
          tone="card-orange"
        />
        <Pin
          x={80}
          y={15}
          w={480}
          on={on(3)}
          title="3. Flawed Oracle"
          sub={`ভুল Expected ("Page reloads silently")`}
          tone="card-purple"
        />
      </ImageSlot>
    </div>
  );
}
