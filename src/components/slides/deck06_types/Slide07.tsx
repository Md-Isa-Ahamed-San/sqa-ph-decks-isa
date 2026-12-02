"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR, useOn } from "./shared";

export function Slide07() {
  const on = useOn();
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader n={7} eyebrow="কে চালাবে?" title={<><span className="hl">মানুষ</span> না <span className="hl">tool</span>?</>} bn="Automation বোরিং কাজ নেয়, মানুষের judgment না" />
      <FramedImage src={`${IMG_DIR}/d06_s07_1.png`} width={1280} top={212}>
        <Pin x={25} y={13} w={430} on={on(1)} title="Manual" sub="দেখে আর বোঝে" tone="card-blue" />
        <Pin x={25} y={88} w={470} on={on(1)} title="বারবার করা ধীর" sub="নতুন feature, usability-তে সেরা" tone="card-orange" />
        <Pin x={75} y={13} w={430} on={on(2)} title="Automation" sub="একই check বারবার" />
        <Pin x={75} y={88} w={470} on={on(2)} title="UI বদলালে script ভাঙে" sub="maintenance খরচ আছে" tone="card-orange" />
      </FramedImage>
    </div>
  );
}
