"use client";

import React from "react";
import { ShieldAlert } from "lucide-react";
import { ImageHeader, ImageSlot, Icon, stepCls, useOn } from "./shared";

export function Slide04() {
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
        n={4}
        eyebrow="Technique 02 · Edge Bugs · Interview Favorite"
        title={
          <>
            <span className="hl">Boundary Value Analysis</span> (BVA)
          </>
        }
        bn="Off-by-one bug মাঝখানে না, ঠিক border-এ লুকায়!"
      />

      {/* Step 1: Two top callouts cleanly above the image so Red/Green gate lights & characters stay 100% clear */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "194px",
          transform: "translateX(-50%)",
          width: "1160px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          zIndex: 2,
        }}
      >
        <div
          className={stepCls(on(1), "card card-red")}
          style={{
            padding: "10px 20px",
            textAlign: "center",
            background: "var(--bg-card)",
          }}
        >
          <div style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 700, color: "var(--cream)" }}>
            Edge Bug: {`> 8 && < 20`}
          </div>
          <div className="bangla" style={{ fontSize: "18px", color: "var(--cream-muted)" }}>
            Pass@123 (8 chars) ঠিক border-এ ভেঙে যায়!
          </div>
        </div>

        <div
          className={stepCls(on(1), "card card-blue")}
          style={{
            padding: "10px 20px",
            textAlign: "center",
            background: "var(--bg-card)",
          }}
        >
          <div style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 700, color: "var(--cream)" }}>
            Middle Passes (12 chars)
          </div>
          <div className="bangla" style={{ fontSize: "18px", color: "var(--cream-muted)" }}>
            EP pass করলেও edge-এ bug লুকিয়ে থাকে
          </div>
        </div>
      </div>

      <ImageSlot
        filename="d10_s04_1.png"
        alt="2D animated night amusement park scene where Nabila kneels with a yellow measuring tape inspecting the exact boundary laser at a roller-coaster height gate with red and green signal lights"
        style={{ left: "50%", top: "282px", width: "1160px", transform: "translateX(-50%)" }}
      >
        {/* Step 2: Interview Rule Banner in completely clear bottom dark band */}
        <div
          style={{
            position: "absolute",
            left: "20px",
            right: "20px",
            bottom: "12px",
            display: "flex",
            justifyContent: "center",
            zIndex: 2,
          }}
        >
          <div
            className={stepCls(on(2), "card card-purple")}
            style={{
              padding: "12px 24px",
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              background: "var(--bg-card)",
            }}
          >
            <Icon icon={ShieldAlert} size="md" tone="accent" />
            <span className="bangla" style={{ fontSize: "20px", fontWeight: 700, color: "var(--cream)", whiteSpace: "nowrap" }}>
              Interview Rule: BVA চলে শুধু Ordered Partitions-এ (Number, Amount, Length, Date) — Dropdown-এ শুধু EP!
            </span>
          </div>
        </div>
      </ImageSlot>
    </div>
  );
}
