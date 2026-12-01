"use client";

import React from "react";
import { useStep } from "~/components/viewer/StepContext";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";
import { FramedImage, Pin } from "./shared";

export function Slide16() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;
  const answered = on(2);
  return (
    <div className="slide-pad" style={{ position: "relative", paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">Shift-left in practice</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        Three <span className="hl">Amigos</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>Story বানানোর আগে তিনজন বসে কথা বলে</div>

      <div className="card card-orange" style={{ position: "absolute", right: "100px", top: "72px", width: "800px", padding: "14px 22px" }}>
        <div className="bangla" style={{ color: "var(--cream)", fontSize: "22px" }}>
          {answered ? (
            <>PO উত্তর দেয়, সেগুলো <b>AC-তে</b> যায়। এখনো code নেই, কিন্তু ৩টা সম্ভাব্য bug আগেই শেষ।</>
          ) : (
            <>PO বা BA + একজন Developer + QA। এটা একটা <b>team practice</b>, official Scrum event না।</>
          )}
        </div>
      </div>

      <FramedImage src="/slides/03_agile_scrum_qa_role_in_sprints/s16-three-amigos.png" width={1320} top={192}>
        <div className="reveal d4" style={{ position: "absolute", inset: 0 }}>
          <Pin x={17} y={87} on={on(1)} w={410} title="প্রশ্ন ১" sub="পঞ্চম ভুল password-এ lock, নাকি ষষ্ঠে?" tone="card-blue" />
          <Pin x={50} y={87} on={on(1)} w={410} title="প্রশ্ন ২" sub="Lock কিছুক্ষণ পর খুলবে, নাকি admin বা email লাগবে?" tone="card-blue" />
          <Pin x={83} y={87} on={on(1)} w={410} title="প্রশ্ন ৩" sub="Lock থাকলে সঠিক Pass@123 কাজ করবে কি?" tone="card-blue" />
        </div>
      </FramedImage>
      <span className="page-num">16 / 22</span>
    </div>
  );
}
