"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR, useOn } from "./shared";

export function Slide04() {
  const on = useOn();
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader n={4} eyebrow="Level 2 · Integration" title={<>Integration: <span className="hl">জোড়ায়</span> সমস্যা</>} bn="একা একা ঠিক, একসাথে ভুল" />
      <FramedImage src={`${IMG_DIR}/d05_s04_1.png`} width={1280} top={212}>
        <Pin x={50} y={9} w={1000} on={on(1)} title="Login form → API → Database" sub="part জোড়া লাগার পর কথা বলছে কি না" tone="card-blue" />
        <Pin x={27} y={78} w={360} on={on(2)} title="Login form" sub="পাঠায় pass" />
        <Pin x={73} y={78} w={360} on={on(2)} title="API" sub="চায় password" />
        <Pin x={50} y={78} w={220} on={on(2)} title="মিলছে না" tone="card-red" />
        <Pin x={50} y={92} w={1000} on={on(3)} title="Backend ready না? নকল response = stub" tone="card-orange" />
      </FramedImage>
    </div>
  );
}
