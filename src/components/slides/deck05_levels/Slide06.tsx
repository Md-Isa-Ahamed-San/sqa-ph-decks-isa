"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR, stepCls, useOn } from "./shared";

const VERDICTS = [
  { text: "Requirement ভাঙা = Bug", tone: "card-red" },
  { text: "নতুন চাওয়া = Change Request", tone: "card-orange" },
  { text: "Client approval = Sign-Off", tone: "card-green" },
];

export function Slide06() {
  const on = useOn();

  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader
        n={6}
        eyebrow="Level 4 · Acceptance (UAT)"
        title={
          <>
            Acceptance: <span className="hl">এটাই কি চেয়েছিলাম?</span>
          </>
        }
        bn="Client নিজে দেখে, তারপর sign-off"
      />

      <FramedImage src={`${IMG_DIR}/d05_s06_1.png`} width={1280} top={212}>
        <Pin
          x={24}
          y={11}
          w={470}
          on={on(1)}
          title="System test (QA)"
          sub="ঠিকমতো বানানো হয়েছে?"
          tone="card-blue"
        />
        <Pin
          x={76}
          y={11}
          w={490}
          on={on(2)}
          title="Acceptance · UAT (Client)"
          sub="আমরা যা চেয়েছিলাম, এটাই কি?"
          tone="card-green"
        />

        <div
          className={stepCls(on(3), "")}
          style={{
            position: "absolute",
            left: "28px",
            right: "28px",
            bottom: "16px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "14px",
            zIndex: 2,
          }}
        >
          {VERDICTS.map((v) => (
            <div
              key={v.text}
              className={`card ${v.tone}`}
              style={{
                padding: "12px 16px",
                textAlign: "center",
                background: "var(--bg-card)",
                boxShadow: "0 10px 26px rgba(0,0,0,0.55)",
              }}
            >
              <span className="bangla" style={{ fontSize: "20px", fontWeight: 700, color: "var(--cream)", lineHeight: 1.35 }}>
                {v.text}
              </span>
            </div>
          ))}
        </div>
      </FramedImage>
    </div>
  );
}
