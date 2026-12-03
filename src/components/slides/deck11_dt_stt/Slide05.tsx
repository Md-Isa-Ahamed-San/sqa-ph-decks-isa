"use client";

import React from "react";
import { ShieldAlert, Lock } from "lucide-react";
import { ImageHeader, ImageSlot, IconBadge, stepCls, useOn } from "./shared";

const PARTS = [
  { name: "1. State", desc: "এখন কোন অবস্থায় আছে (Ordered / Cooking)" },
  { name: "2. Input / Event", desc: "User বা system কী trigger করল" },
  { name: "3. Transition", desc: "এক অবস্থা থেকে আরেক অবস্থায় যাওয়া" },
  { name: "4. Output", desc: "User বা system কী result পেল" },
];

export function Slide05() {
  const on = useOn();

  return (
    <div
      className="slide-pad"
      style={{
        paddingTop: "var(--slide-pad-top, 72px)",
        paddingBottom: "var(--slide-pad-bottom, 140px)",
        paddingLeft: "var(--slide-pad-x, 100px)",
        paddingRight: "var(--slide-pad-x, 100px)",
      }}
    >
      <ImageHeader
        n={5}
        eyebrow="Technique 02 · History & Behavior"
        title={
          <>
            <span className="hl">State Transition</span> Basics
          </>
        }
        bn="একই কাজ আগের state দেখে আলাদা ফল দেয়—৪টা মূল অংশ"
      />

      <ImageSlot
        filename="d11_s05_1.png"
        alt="2D animated café scene showing four coffee order states left to right: Sadia canceling an ordered slip with a green checkmark, a barista blocking cancel while brewing with a red X, a glowing ready cup, and a smiling customer drinking served coffee"
        style={{ left: "100px", top: "204px" }}
      />

      {/* Right column (400px inside x:1420..1820) — zero overlap on the 1280px image */}
      <div
        style={{
          position: "absolute",
          left: "1416px",
          top: "204px",
          width: "404px",
          height: "720px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "14px",
        }}
      >
        <div
          className={stepCls(on(1), "card card-blue")}
          style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: "12px", flex: 1, justifyContent: "center" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
            <IconBadge icon={ShieldAlert} size="md" tone="blue" />
            <div className="card-title" style={{ fontSize: "24px" }}>4 Building Blocks</div>
          </div>
          {PARTS.map((p) => (
            <div key={p.name} style={{ background: "var(--bg-deep)", borderRadius: "10px", padding: "12px 14px", border: "1px solid var(--gray-line)" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 700, color: "var(--blue)" }}>{p.name}</div>
              <div className="bangla" style={{ fontSize: "18px", color: "var(--cream)", lineHeight: 1.4 }}>{p.desc}</div>
            </div>
          ))}
        </div>

        <div
          className={stepCls(on(2), "card card-red")}
          style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "10px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <IconBadge icon={Lock} size="md" tone="red" />
            <div className="card-title" style={{ fontSize: "23px", color: "var(--red)" }}>Login Lock Tie-In</div>
          </div>
          <div className="bangla" style={{ fontSize: "19px", color: "var(--cream)", lineHeight: 1.45 }}>
            ১–৪ বার ভুল password → <strong style={{ color: "var(--accent)" }}>Active</strong> থাকে।{" "}
            <strong style={{ color: "var(--red)" }}>5th failed attempt</strong> → <strong style={{ color: "var(--red)" }}>Locked</strong> (6th ঠিক password-ও ঢুকতে দেয় না!)
          </div>
        </div>
      </div>
    </div>
  );
}
