"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";
import { FramedImage, Pin } from "./shared";

export function Slide06() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad" style={{ position: "relative", paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Scrum Team · 3 accountabilities</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        Meet the <span className="hl">team</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>Scrum team-এ তিনটা accountability, সাধারণত দশজন বা তার কম</div>

      <div className={stepCls(on(3), "card card-orange")} style={{ position: "absolute", right: "100px", top: "72px", width: "780px", padding: "14px 22px" }}>
        <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>
          <b>QA হলো job title</b>, আর Scrum accountability হলো <b>Developers</b>। Scrum-এ আলাদা &ldquo;QA role&rdquo; নেই।
        </div>
      </div>

      <FramedImage src="/slides/03_agile_scrum_qa_role_in_sprints/s06-three-hats-team.png" width={1320} top={192}>
        <div className="reveal d4" style={{ position: "absolute", inset: 0 }}>
          <Pin x={16} y={89} on w={320} title="Product Owner (PO)" sub="Nadia · কী বানানো হবে" />
          <Pin x={41} y={89} on={on(1)} w={320} title="Scrum Master (SM)" sub="Karim · coach, boss না" />
          <Pin x={76} y={89} on={on(2)} w={540} title="Developers" sub="Sabbir, Tania, Mim · Increment বানায়" />
        </div>
      </FramedImage>
      <span className="page-num">06 / 22</span>
    </div>
  );
}
