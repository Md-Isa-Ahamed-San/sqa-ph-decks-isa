"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR, useOn } from "./shared";

export function Slide02() {
  const on = useOn();
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader n={2} eyebrow="Testing Level" title={<>ছোট থেকে বড়, <span className="hl">৪টা Level</span></>} bn="Level মানে কত বড় অংশ test করছি" />
      <FramedImage src={`${IMG_DIR}/d05_s02_1.png`} width={1280} top={212}>
        <Pin x={11} y={33} w={220} on={on(1)} title="Unit" sub="একটা function" />
        <Pin x={30} y={33} w={260} on={on(2)} title="Integration" sub="part জোড়া" tone="card-blue" />
        <Pin x={52} y={10} w={280} on={on(3)} title="System" sub="পুরো app" tone="card-orange" />
        <Pin x={76} y={10} w={300} on={on(4)} title="Acceptance" sub="client নিজে দেখে" tone="card-red" />
        <Pin x={50} y={93} w={1000} on={on(4)} title="ছোট level-এ bug ধরলে কারণ খোঁজা সহজ" />
      </FramedImage>
    </div>
  );
}
