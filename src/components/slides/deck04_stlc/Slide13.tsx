"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR, useOn } from "./shared";

export function Slide13() {
  const on = useOn();
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader n={13} eyebrow="Gates" title={<><span className="hl">Entry</span> আর <span className="hl">Exit</span> criteria</>} bn="শুরুর শর্ত আর শেষের শর্ত" />
      <FramedImage src={`${IMG_DIR}/d04_s13_1.png`} width={1280} top={212}>
        <Pin x={25} y={14} on={on(1)} w={520} title="Entry criteria" sub="শুরুর আগের gate" tone="card-red" />
        <Pin x={25} y={84} on={on(1)} w={540} title="পূরণ না হলে শুরু করা উচিত না" sub="না থাকলে ভাঙা build, অস্পষ্ট requirement" tone="card-red" />
        <Pin x={75} y={14} on={on(2)} w={520} title="Exit criteria" sub="শেষ ধরার gate" />
        <Pin x={75} y={84} on={on(2)} w={540} title="পূরণ হলে phase শেষ ধরা যায়" sub="না থাকলে উত্তর হয় মতামত, প্রমাণ না" />
        <Pin x={50} y={72} on w={240} title="কাজ" sub="Work" tone="card-blue" />
      </FramedImage>
    </div>
  );
}
