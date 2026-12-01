"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";
import { FramedImage, Pin } from "./shared";

export function Slide12() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  return (
    <div className="slide-pad" style={{ position: "relative", paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">A game-team example · Daily login reward</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        DoD vs <span className="hl">Beta</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>Sprint-এর কাজ শেষ হওয়া আর user-এর মতামত নেওয়া, দুটো আলাদা</div>

      <FramedImage src="/slides/03_agile_scrum_qa_role_in_sprints/s12-game-build-stages.png" width={1330} top={192}>
        <div className="reveal d4" style={{ position: "absolute", inset: 0 }}>
          <Pin x={14} y={8} on w={290} title="Sprint + DoD" sub="প্রতি sprint-এ" tone="card-blue" />
          <Pin x={52} y={8} on={on(1)} w={310} title="Closed alpha" sub="Real player, streamer" tone="card-purple" />
          <Pin x={87} y={8} on={on(1)} w={250} title="Beta" sub="আরও বেশি player" tone="card-purple" />
          <Pin x={17} y={91} on={on(1)} w={320} title="Product Backlog" sub="Bug আর idea এখানে ফেরে" tone="card-green" />
          <div style={{ position: "absolute", left: "33%", right: "2%", top: "82%" }}>
            <div className={stepCls(on(2), "card card-orange")} style={{ padding: "14px 20px", textAlign: "center", background: "var(--bg-card)" }}>
              <span className="bangla" style={{ color: "var(--cream)", fontSize: "23px" }}>
                <b>DoD</b> বলে এই sprint-এর কাজ শেষ। <b>Beta</b> বলে সেই কাজ user-এর কাছে কেমন লাগছে।
              </span>
            </div>
          </div>
        </div>
      </FramedImage>
      <span className="page-num">12 / 22</span>
    </div>
  );
}
