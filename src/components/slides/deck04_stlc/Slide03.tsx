"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR, stepCls, useOn } from "./shared";

export function Slide03() {
  const on = useOn();
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader n={3} eyebrow="SDLC আর STLC" title={<>STLC হলো SDLC-র <span className="hl">ভেতরের testing process</span></>} bn="Developer বানায়, QA একই সময়ে STLC চালায়" />
      <div
        className={stepCls(on(1), "card card-blue")}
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
          SDLC: Requirement → Design → Code → Test → Release
        </span>
        <span className="bangla" style={{ fontSize: "19px", color: "var(--cream-muted)" }}>
          · software বানানোর পুরো process
        </span>
      </div>
      <FramedImage src={`${IMG_DIR}/d04_s03_1.png`} width={1160} top={262}>
        <Pin x={50} y={47.5} w={760} on={on(2)} title="STLC: testing-এর ভেতরের process" sub="একই সময়ে চলে" />
        <Pin x={50} y={92} w={1040} on={on(2)} title="CI/CD-র মতো: stage + gate + output" sub="STLC-তে: phase + Entry/Exit gate + Deliverable" tone="card-orange" />
      </FramedImage>
    </div>
  );
}
