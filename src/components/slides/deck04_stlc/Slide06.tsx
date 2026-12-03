"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR } from "./shared";

export function Slide06() {
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader n={6} eyebrow="Gotchas" title={<>STLC <span className="hl">কঠোর linear</span> নয়</>} bn="তিনটা কথা পরিষ্কার করে নাও" />
      <div
        className="card card-orange"
        style={{
          position: "absolute",
          left: "50%",
          top: "184px",
          transform: "translateX(-50%)",
          width: "1160px",
          padding: "10px 24px",
          display: "flex",
          alignItems: "baseline",
          justifyContent: "center",
          gap: "16px",
          background: "var(--bg-card)",
          zIndex: 2,
        }}
      >
        <span style={{ fontFamily: "var(--font-display)", fontSize: "24px", fontWeight: 700, color: "var(--cream)" }}>
          Requirement বদলালে আগের phase-এ ফেরা
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "19px", color: "var(--orange)", fontWeight: 600 }}>
          · Loop back
        </span>
      </div>
      <FramedImage src={`${IMG_DIR}/d04_s06_1.png`} width={1160} top={262}>
        <Pin x={25} y={80} on w={520} title="Phase 1–3 code-এর আগেই শুরু" sub="Early start" />
        <Pin x={75} y={80} on w={520} title="নাম আর সংখ্যা আলাদা" sub="কেউ ৬টা, কেউ ৭টা; আমরা common ৬টা" tone="card-blue" />
        <Pin x={50} y={94} on w={860} title="Agile-এ প্রতি sprint-এ ছোট আকারে ঘুরে আসে" tone="card-purple" />
      </FramedImage>
    </div>
  );
}
