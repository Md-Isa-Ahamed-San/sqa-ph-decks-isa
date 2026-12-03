"use client";

import React from "react";
import { FramedImage, ImageHeader, Pin, IMG_DIR, stepCls, useOn } from "./shared";

export function Slide06() {
  const on = useOn();

  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <ImageHeader
        n={6}
        eyebrow="Exploratory Testing"
        title={
          <>
            Exploratory = <span className="hl">plan করে ঘুরে দেখা</span>
          </>
        }
        bn="যা খুশি click না — Charter, Time box আর Notes নিয়ে অজানা bug খোঁজা"
      />

      <FramedImage src={`${IMG_DIR}/d06_s06_1.png`} width={1280} top={212}>
        <Pin
          x={65}
          y={10}
          w={500}
          on={on(1)}
          title="1. Charter · এক লাইনের goal"
          sub="অদ্ভুত input দিয়ে Login দেখব"
          tone="card-blue"
        />
        <Pin
          x={88}
          y={28}
          w={250}
          on={on(2)}
          title="2. Time box"
          sub="যেমন ৩০ মিনিট"
          tone="card-orange"
        />

        <div
          className={stepCls(on(3), "")}
          style={{
            position: "absolute",
            left: "24px",
            right: "24px",
            bottom: "14px",
            display: "grid",
            gridTemplateColumns: "1.12fr 1fr",
            gap: "14px",
            zIndex: 2,
          }}
        >
          <div
            className="card card-green"
            style={{
              padding: "11px 16px",
              textAlign: "center",
              background: "var(--bg-card)",
              boxShadow: "0 10px 26px rgba(0,0,0,0.55)",
            }}
          >
            <span className="bangla" style={{ fontSize: "19px", fontWeight: 700, color: "var(--cream)", lineHeight: 1.35 }}>
              3. Notes: কী করলাম, কী দেখলাম · space? Uppercase?
            </span>
          </div>
          <div
            className="card card-purple"
            style={{
              padding: "11px 16px",
              textAlign: "center",
              background: "var(--bg-card)",
              boxShadow: "0 10px 26px rgba(0,0,0,0.55)",
            }}
          >
            <span className="bangla" style={{ fontSize: "19px", fontWeight: 700, color: "var(--cream)", lineHeight: 1.35 }}>
              Requirement-এ না থাকলে bug না, BA/PO-কে question
            </span>
          </div>
        </div>
      </FramedImage>
    </div>
  );
}
