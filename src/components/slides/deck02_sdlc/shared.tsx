"use client";

import React from "react";

/** Step-reveal style shared by the SDLC deck: elements start hidden and get class "sd-on" when their step is reached. */
export function StepStyle() {
  return (
    <style>{`
      .sd-step { opacity: 0; transform: translateY(20px); transition: opacity .6s var(--ease-out-expo), transform .6s var(--ease-out-expo); }
      .sd-step.sd-on { opacity: 1; transform: none; }
      @media (prefers-reduced-motion: reduce) { .sd-step { transition: none; transform: none; } }
    `}</style>
  );
}

export const stepCls = (on: boolean, extra = "") => `sd-step${on ? " sd-on" : ""} ${extra}`.trim();
