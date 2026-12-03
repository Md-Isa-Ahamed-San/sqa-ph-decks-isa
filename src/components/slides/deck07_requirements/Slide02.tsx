"use client";

import React from "react";
import { ImageHeader, Pin, IMG_DIR, useOn } from "./shared";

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
        eyebrow="Core Concept · Shift-Left"
        title={
          <>
            Code-এর আগেই <span className="hl">Requirement Check</span>
          </>
        }
        bn="Doc-এ bug ধরা মানে কয়েক মিনিটে fix"
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "212px",
          width: "1280px",
          aspectRatio: "1672 / 941",
          transform: "translateX(-50%)",
          borderRadius: "20px",
          overflow: "hidden",
          border: "1px solid rgba(var(--accent-rgb), 0.28)",
        }}
      >
        <img
          src={`${IMG_DIR}/d07_s02_1.png`}
          alt="Detailed 2D animated before-and-after scene showing Tanvir calmly circling a requirement gap in morning light versus tired Sabbir and Tanvir debugging late-night code rework"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        <Pin
          x={25}
          y={15}
          w={540}
          on={on(1)}
          title="Requirements Analysis · Test Basis"
          sub="Doc পড়ে unclear আর missing কথা বের করা"
          tone="card-blue"
        />
        <Pin
          x={75}
          y={15}
          w={540}
          on={on(2)}
          title="Shift-Left: Late Fix = Rework"
          sub="Doc-এ fix কয়েক মিনিট · Code-এর পর অনেক সময়"
          tone="card-red"
        />
      </div>
    </div>
  );
}
