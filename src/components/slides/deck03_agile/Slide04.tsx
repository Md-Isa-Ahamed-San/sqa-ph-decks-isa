"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  ChevronRight,
  Handshake,
  Info,
  MonitorCheck,
  RefreshCw,
  Sparkles,
  Users,
} from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon, IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

interface ManifestoPair {
  num: string;
  icon: LucideIcon;
  leftEn: string;
  leftBn: string;
  rightEn: string;
  rightBn: string;
}

const PAIRS: ManifestoPair[] = [
  {
    num: "01",
    icon: Users,
    leftEn: "Individuals and interactions",
    leftBn: "সবার আগে মানুষ আর সরাসরি কথা বলা",
    rightEn: "processes and tools",
    rightBn: "নিয়ম আর tool (যেমন Jira)",
  },
  {
    num: "02",
    icon: MonitorCheck,
    leftEn: "Working software",
    leftBn: "আসলে কাজ করে এমন software তৈরি করা",
    rightEn: "comprehensive documentation",
    rightBn: "বড় বড় file লেখা",
  },
  {
    num: "03",
    icon: Handshake,
    leftEn: "Customer collaboration",
    leftBn: "Customer-এর সাথে মিলেমিশে কাজ করা",
    rightEn: "contract negotiation",
    rightBn: "শুধু শুরুর contract-এর শর্ত",
  },
  {
    num: "04",
    icon: RefreshCw,
    leftEn: "Responding to change",
    leftBn: "নতুন change এলে নিজেকে মানিয়ে নেওয়া",
    rightEn: "following a plan",
    rightBn: "পুরোনো plan ধরে রাখা",
  },
];

const ROW_GRID: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1.48fr) 128px minmax(0, 1fr)",
  gap: "16px",
  alignItems: "stretch",
};

export function Slide04() {
  const { currentStep, isExport } = useStep();
  const on = (n: number) => isExport || currentStep >= n;

  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <style>{`
        .s04-bar-fill {
          transform-origin: left center;
          transition: transform 0.75s var(--ease-out-expo);
        }
        .s04-left-active {
          border-color: var(--accent) !important;
          box-shadow: 0 0 0 1px rgba(var(--accent-rgb), 0.35), 0 10px 28px rgba(var(--accent-rgb), 0.14);
        }
        @media (prefers-reduced-motion: reduce) {
          .s04-bar-fill { transition: none; }
        }
      `}</style>

      <div className="slide-eyebrow reveal d1">Agile Manifesto · 2001, Snowbird, Utah</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
        The Manifesto, <span className="hl">simply</span>
      </h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>
        চারটা জোড়া value: বাম পাশ বেশি important, তবে ডান পাশও দরকার
      </div>

      <div
        style={{
          margin: "auto 0",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        {/* Column headers — visible from step 0 so the canvas is never empty */}
        <div
          className="reveal d4"
          style={{ ...ROW_GRID, alignItems: "center", paddingBottom: "2px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "12px",
              background: "var(--green-bg)",
              border: "1px solid rgba(var(--accent-rgb), 0.28)",
            }}
          >
            <Icon icon={Sparkles} size="sm" tone="accent" />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "15px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "var(--accent)",
              }}
            >
              VALUE MORE
            </span>
            <span style={{ color: "var(--cream-dim)" }}>·</span>
            <span className="bangla" style={{ fontSize: "20px", color: "var(--cream)" }}>
              বেশি গুরুত্ব (আগে)
            </span>
          </div>

          <div
            style={{
              textAlign: "center",
              fontFamily: "var(--font-mono)",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "var(--cream-dim)",
            }}
          >
            OVER
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "12px",
              background: "var(--bg-card)",
              border: "1px dashed rgba(var(--accent-rgb), 0.22)",
            }}
          >
            <Icon icon={CheckCircle2} size="sm" tone="muted" />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "15px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "var(--cream-muted)",
              }}
            >
              STILL NEEDED
            </span>
            <span style={{ color: "var(--cream-dim)" }}>·</span>
            <span className="bangla" style={{ fontSize: "20px", color: "var(--cream-muted)" }}>
              এটাও দরকার
            </span>
          </div>
        </div>

        {/* 4 weighted comparison rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {PAIRS.map((p, idx) => {
            const stepNum = idx + 1;
            const visible = on(stepNum);
            const active = !isExport && currentStep === stepNum;

            return (
              <div key={p.num} className={stepCls(visible)} style={ROW_GRID}>
                {/* Left: Value More */}
                <div
                  className={`card card-green${active ? " s04-left-active" : ""}`}
                  style={{
                    padding: "18px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "18px",
                    borderLeft: "4px solid var(--accent)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "17px",
                      fontWeight: 700,
                      color: "var(--accent)",
                      minWidth: "28px",
                    }}
                  >
                    {p.num}
                  </span>
                  <IconBadge icon={p.icon} size="lg" tone="accent" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 800,
                        fontSize: "29px",
                        lineHeight: 1.18,
                        color: "var(--cream)",
                      }}
                    >
                      {p.leftEn}
                    </div>
                    <div
                      className="bangla"
                      style={{
                        color: "var(--cream)",
                        fontSize: "22px",
                        lineHeight: 1.45,
                        marginTop: "4px",
                      }}
                    >
                      {p.leftBn}
                    </div>
                  </div>
                </div>

                {/* Center: Over + animated 70/30 weight bar */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "0 4px",
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      padding: "4px 12px",
                      borderRadius: "999px",
                      background: "var(--green-bg)",
                      border: "1px solid rgba(var(--accent-rgb), 0.25)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "15px",
                        fontWeight: 700,
                        color: "var(--accent)",
                      }}
                    >
                      over
                    </span>
                    <Icon icon={ChevronRight} size="xs" tone="accent" />
                  </div>
                  <div
                    aria-hidden="true"
                    style={{
                      width: "100%",
                      height: "8px",
                      borderRadius: "999px",
                      background: "var(--gray-line)",
                      display: "flex",
                      gap: "4px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      className="s04-bar-fill"
                      style={{
                        width: "70%",
                        height: "100%",
                        borderRadius: "999px",
                        background: "var(--accent)",
                        transform: visible ? "scaleX(1)" : "scaleX(0)",
                      }}
                    />
                    <div
                      className="s04-bar-fill"
                      style={{
                        width: "30%",
                        height: "100%",
                        borderRadius: "999px",
                        background: "var(--cream-dim)",
                        transform: visible ? "scaleX(1)" : "scaleX(0)",
                      }}
                    />
                  </div>
                </div>

                {/* Right: Still Needed */}
                <div
                  className="card"
                  style={{
                    padding: "18px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    background: "var(--bg-card)",
                    border: "1px dashed rgba(var(--accent-rgb), 0.24)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "26px",
                      lineHeight: 1.18,
                      color: "var(--cream-muted)",
                    }}
                  >
                    {p.rightEn}
                  </div>
                  <div
                    className="bangla"
                    style={{
                      color: "var(--cream-muted)",
                      fontSize: "21px",
                      lineHeight: 1.45,
                      marginTop: "4px",
                    }}
                  >
                    {p.rightBn}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Step 5: Myth-buster callout */}
        <div
          className={stepCls(on(5), "card card-orange")}
          style={{
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginTop: "4px",
          }}
        >
          <IconBadge icon={Info} size="md" tone="orange" />
          <div className="bangla" style={{ color: "var(--cream)", fontSize: "23px", lineHeight: 1.45 }}>
            Agile মানে documentation নেই?{" "}
            <strong style={{ color: "var(--orange)" }}>না।</strong> Planning নেই?{" "}
            <strong style={{ color: "var(--orange)" }}>তাও না।</strong> Mim এখনো test case আর bug
            report লেখে; plan হয় ছোট cycle-এ, বারবার।
          </div>
        </div>
      </div>

      <span className="page-num">04 / 22</span>
    </div>
  );
}
