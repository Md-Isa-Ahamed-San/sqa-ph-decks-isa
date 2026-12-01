"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR, useOn } from "./shared";

export function Slide03() {
  const on = useOn();
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader n={3} eyebrow="SDLC আর STLC" title={<>STLC হলো SDLC-র <span className="hl">ভেতরের testing process</span></>} bn="Developer বানায়, QA একই সময়ে STLC চালায়" />
      <FramedImage src={`${IMG_DIR}/d04_s03_1.png`} width={1280} top={212}>
        <Pin x={50} y={9} w={1000} on={on(1)} title="SDLC: Requirement → Design → Code → Test → Release" sub="software বানানোর পুরো process" tone="card-blue" />
        <Pin x={50} y={50} w={820} on={on(2)} title="STLC: testing-এর ভেতরের process" sub="একই সময়ে চলে" />
        <Pin x={50} y={91} w={1100} on={on(2)} title="CI/CD-র মতো: stage + gate + output" sub="STLC-তে: phase + Entry/Exit gate + Deliverable" tone="card-orange" />
      </FramedImage>
    </div>
  );
}
