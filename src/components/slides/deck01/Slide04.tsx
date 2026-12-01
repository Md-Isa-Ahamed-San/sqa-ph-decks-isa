"use client";

import React from "react";

export function Slide04() {
  return (
    <>
      {/* Image-as-slide: the kitchen illustration carries QA/QC/Testing + Prevent/Inspect/Find */}
      <div className="slide-pad" style={{ position: "relative", padding: 0, overflow: "hidden" }}>
        <img
          src="/slides/01_sqa_foundations_mindset_career/s04-kitchen.png"
          alt="QA prevents, QC inspects, Testing finds — kitchen analogy"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            zIndex: 0,
          }}
        />

        {/* Image is self-contained (QA/QC/Testing + Prevent/Inspect/Find baked in).
            The nuance "Testing is part of QC" is delivered in the s4 narration. */}
      </div>
    </>
  );
}
