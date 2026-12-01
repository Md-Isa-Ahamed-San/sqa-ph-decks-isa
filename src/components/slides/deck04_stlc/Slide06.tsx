"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR } from "./shared";

export function Slide06() {
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader n={6} eyebrow="Gotchas" title={<>STLC <span className="hl">কঠোর linear</span> নয়</>} bn="তিনটা কথা পরিষ্কার করে নাও" />
      <FramedImage src={`${IMG_DIR}/d04_s06_1.png`} width={1280} top={212}>
        <Pin x={50} y={9} on w={820} title="Requirement বদলালে আগের phase-এ ফেরা" sub="Loop back" tone="card-orange" />
        <Pin x={25} y={80} on w={560} title="Phase 1–3 code-এর আগেই শুরু" sub="Early start" />
        <Pin x={75} y={80} on w={560} title="নাম আর সংখ্যা আলাদা" sub="কেউ ৬টা, কেউ ৭টা; আমরা common ৬টা" tone="card-blue" />
        <Pin x={50} y={94} on w={900} title="Agile-এ প্রতি sprint-এ ছোট আকারে ঘুরে আসে" tone="card-purple" />
      </FramedImage>
    </div>
  );
}
