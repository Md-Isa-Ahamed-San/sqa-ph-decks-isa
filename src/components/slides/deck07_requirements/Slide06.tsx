"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { ImageHeader, Pin, Icon, IMG_DIR, stepCls, useOn } from "./shared";

const QA_CHECKS = ["Pass/Fail বলা যায়?", "Negative case আছে?", "Exact সংখ্যা আছে?"];

export function Slide06() {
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
        n={6}
        eyebrow="Big Picture vs Exact Checklist"
        title={
          <>
            User Story বনাম <span className="hl">Acceptance Criteria</span>
          </>
        }
        bn='Feature কখন "Done" বলা যাবে তার exact checklist'
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "212px",
          width: "1280px",
          aspectRatio: "1672 / 941",
          transform: "translateX(-50%)",
          borderRadius: "20px",
          overflow: "hidden",
          border: "1px solid rgba(var(--accent-rgb), 0.32)",
          background: "var(--bg-deep)",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.6)",
        }}
      >
        <img
          src={`${IMG_DIR}/d07_s06_1.png`}
          alt="Detailed 2D animated split scene in a Bangladeshi tailor shop showing Tanvir giving a broad photo idea on the left versus the tailor measuring and ticking a detailed checklist slip on the right"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />

        {/* Step 1: Left half — User Story */}
        <Pin
          x={24}
          y={12}
          w={520}
          on={on(1)}
          title="User Story · বড় ছবি"
          sub="কে, কী, কেন — এখানে exact rule থাকে না"
          tone="card-purple"
        />

        {/* Step 2: Right half — Acceptance Criteria (AC) */}
        <Pin
          x={75}
          y={12}
          w={560}
          on={on(2)}
          title="Acceptance Criteria (AC)"
          sub='কখন "Done" বা "Pass" হবে তার testable checklist'
          tone="card-blue"
        />

        {/* Step 2: Bottom QA 3-check pills seated cleanly inside the bottom dark band */}
        <div
          className={stepCls(on(2), "")}
          style={{
            position: "absolute",
            left: "120px",
            right: "120px",
            bottom: "16px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
            zIndex: 2,
          }}
        >
          {QA_CHECKS.map((txt) => (
            <div
              key={txt}
              className="card card-green"
              style={{
                padding: "11px 16px",
                background: "var(--bg-card)",
                borderRadius: "999px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
              }}
            >
              <Icon icon={CheckCircle2} size="sm" tone="accent" />
              <span className="bangla" style={{ fontSize: "20px", fontWeight: 700, color: "var(--cream)", whiteSpace: "nowrap" }}>
                {txt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
