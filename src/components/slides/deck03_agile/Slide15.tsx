"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";
import { FramedImage, Pin } from "./shared";

export function Slide15() {
  const { currentStep, isExport } = useStep();
  const left = isExport || currentStep >= 1;
  return (
    <div className="slide-pad" style={{ position: "relative", paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">QA&apos;s real job · Shift-left</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        <span className="hl">Shift-left</span>: test early
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>একটা বাড়ি বানানোর কথা ভাবো</div>

      <div className={stepCls(left, "card card-orange")} style={{ position: "absolute", right: "100px", top: "72px", width: "800px", padding: "14px 22px" }}>
        <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>
          তবে সীমা আছে: software-এ design বদলানো বাড়ির চেয়ে সহজ, তাই Agile মানে <b>&ldquo;কোনো plan নেই&rdquo;</b> না।
        </div>
      </div>

      <FramedImage src="/slides/03_agile_scrum_qa_role_in_sprints/s15-house-inspector.png" width={1330} top={192}>
        <div className="reveal d4" style={{ position: "absolute", inset: 0 }}>
          <Pin x={21} y={90} on w={420} title="প্রতিটা ঘর শেষে inspect" sub="wiring, plumbing: সমস্যা ছোট" tone="card-green" />
          <Pin x={86} y={90} on w={330} title="শেষ দিনে inspector" sub="সব ভুল একসাথে ধরা পড়ে" tone="card-red" />
          <Pin x={52} y={90} on={left} w={400} title="Shift-left" sub="testing যত আগে সম্ভব শুরু করা" tone="card-blue" />
        </div>
      </FramedImage>
      <span className="page-num">15 / 22</span>
    </div>
  );
}
