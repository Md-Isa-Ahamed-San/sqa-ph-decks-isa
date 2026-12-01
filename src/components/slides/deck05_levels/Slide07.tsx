"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR, useOn } from "./shared";

export function Slide07() {
  const on = useOn();
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader n={7} eyebrow="Box Approach" title={<>ভেতর কতটুকু দেখি? <span className="hl">৩টা Box</span></>} bn="Manual বা automation, সেটা বিষয় না" />
      <FramedImage src={`${IMG_DIR}/d05_s07_1.png`} width={1280} top={212}>
        <Pin x={19} y={13} w={380} on={on(1)} title="Black box" sub="ভেতর দেখি না" tone="card-blue" />
        <Pin x={51} y={13} w={380} on={on(2)} title="White box" sub="পুরো code দেখি" />
        <Pin x={81} y={13} w={380} on={on(3)} title="Grey box" sub="কিছুটা জানি" tone="card-orange" />
        <Pin x={50} y={92} w={1000} on={on(3)} title="Box মানে ভেতর কতটুকু দেখছি" />
      </FramedImage>
    </div>
  );
}
