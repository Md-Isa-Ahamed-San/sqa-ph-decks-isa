"use client";

import React from "react";
import { Brain, Search, Ruler } from "lucide-react";
import { Icon } from "~/components/ui/Icon";
import { useStep } from "~/components/viewer/StepContext";

const CARDS = [
  {
    icon: Brain,
    title: "Critical Thinking",
    bn: "যা বলা হয়েছে, সেটা সরাসরি মেনে না নিয়ে প্রশ্ন করা",
    example: "“Payment fail হলে কি টাকা কাটবে?”",
  },
  {
    icon: Search,
    title: "Curiosity",
    bn: "“এটা করলে কী হবে?” — সবসময় এই কৌতূহল রাখা",
    example: "“Email field-এ শুধু space দিলে কী হবে?”  “Pay button দুইবার click করলে?”",
  },
  {
    icon: Ruler,
    title: "Attention to Detail",
    bn: "ছোট ছোট জিনিসও চোখে পড়া",
    example: "Button 2px সরে আছে · price-এ ৳ sign নেই · heading-এ typo",
  },
];

export function Slide16() {
  const { currentStep, isExport } = useStep();

  return (
    <>
      <style>{`
        .s16-card { opacity: 0; transform: translateY(24px); transition: opacity .6s var(--ease-out-expo), transform .6s var(--ease-out-expo); }
        .s16-card.on { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) { .s16-card { transition: none; transform: none; } }
      `}</style>
      <div className="slide-pad">
        <div className="slide-eyebrow reveal d1">QA Mindset</div>
        <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "8px" }}>
          Developer asks <span style={{ color: "var(--cream-muted)" }}>“Does it work?”</span> — QA asks{" "}
          <span className="hl">“How can it break?”</span>
        </h2>

        <div style={{ margin: "auto 0", display: "flex", gap: "32px" }}>
          {CARDS.map((c, i) => (
            <div
              key={c.title}
              className={`card card-green s16-card${isExport || currentStep >= i + 1 ? " on" : ""}`}
              style={{ flex: 1, padding: "36px 32px", display: "flex", flexDirection: "column", gap: "18px" }}
            >
              <div style={{ color: "var(--accent)" }}>
                <Icon icon={c.icon} size="xl" tone="accent" />
              </div>
              <div className="card-title" style={{ fontSize: "28px", marginBottom: 0 }}>{c.title}</div>
              <div className="bangla" style={{ fontSize: "22px", lineHeight: 1.5, color: "var(--cream)" }}>{c.bn}</div>
              <div
                style={{
                  marginTop: "auto",
                  padding: "18px 20px",
                  borderRadius: "12px",
                  background: "var(--bg-card)",
                  borderLeft: "4px solid var(--accent)",
                  fontSize: "22px",
                  lineHeight: 1.5,
                  color: "var(--cream)",
                }}
              >
                {c.example}
              </div>
            </div>
          ))}
        </div>

        <div className="bottom-bar"></div>
        <span className="page-num">05 / 10</span>
      </div>
    </>
  );
}
