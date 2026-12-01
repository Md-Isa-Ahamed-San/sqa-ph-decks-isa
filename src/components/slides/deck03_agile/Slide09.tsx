"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";
import { FramedImage, Pin } from "./shared";

export function Slide09() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad" style={{ position: "relative", paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Mim&apos;s team has a problem</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        What does <span className="hl">&ldquo;done&rdquo;</span> mean?
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>তিনজন, তিনটা আলাদা মানে</div>

      <div className={stepCls(on(2), "card card-green")} style={{ position: "absolute", right: "100px", top: "72px", width: "800px", padding: "14px 22px" }}>
        <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>
          <b>Definition of Done (DoD)</b>: team-এর agreed checklist, কখন একটা story সত্যিই শেষ বলা যাবে।
        </div>
      </div>

      <FramedImage src="/slides/03_agile_scrum_qa_role_in_sprints/s09-three-meanings-of-done.png" width={1320} top={192}>
        <div className="reveal d4" style={{ position: "absolute", inset: 0 }}>
          <Pin x={17} y={86} on w={400} title="Sabbir · Developer" sub="“আমার code লেখা শেষ, তাই done।”" tone="card-blue" />
          <Pin x={50} y={86} on={on(1)} w={440} title="Nadia · PO" sub="“আমি তো এখনো দেখিনি, তাই done না।”" tone="card-blue" />
          <Pin x={83} y={86} on={on(2)} w={380} title="Mim · QA" sub="“আমি তো test-ই করিনি।”" tone="card-blue" />
        </div>
      </FramedImage>
      <span className="page-num">09 / 22</span>
    </div>
  );
}
