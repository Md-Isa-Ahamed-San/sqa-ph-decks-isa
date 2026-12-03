"use client";

import React from "react";
import { Chip, Frame, stepCls, useOn, type Tone } from "./shared";

interface QuestionRow {
  step: number;
  qId: string;
  questionBn: string;
  owner: string;
  tone: Tone;
}

const QUESTIONS: QuestionRow[] = [
  {
    step: 1,
    qId: "Q1",
    questionBn: '"Too many" মানে ঠিক কতবার — ৩ বার না ৫ বার, আর পরপর হতে হবে?',
    owner: "Ask PO",
    tone: "purple",
  },
  {
    step: 2,
    qId: "Q2",
    questionBn: "Account কতক্ষণ lock থাকবে, আর unlock কীভাবে হবে?",
    owner: "Ask PO",
    tone: "purple",
  },
  {
    step: 3,
    qId: "Q3",
    questionBn: "Wrong password (Wrong@999) দিলে exact error text কী দেখাবে?",
    owner: "PO · Designer",
    tone: "blue",
  },
  {
    step: 4,
    qId: "Q4",
    questionBn: "Field ফাঁকা থাকলে, বা RAHIM@TEST.COM / শেষে space দিলে কী হবে?",
    owner: "PO · Dev",
    tone: "orange",
  },
  {
    step: 5,
    qId: "Q5",
    questionBn: "Account lock অবস্থায় সঠিক Pass@123 দিলে কি lock-ই থাকবে?",
    owner: "PO · Dev",
    tone: "green",
  },
];

export function Slide09() {
  const on = useOn();

  return (
    <Frame
      n={9}
      eyebrow="Walkthrough · Part 2"
      title={
        <>
          Team-কে করার <span className="hl">৫টা Sharp প্রশ্ন</span>
        </>
      }
      bn="সঠিক মানুষকে জিজ্ঞেস করো, উত্তর ticket-এ লিখে রাখো"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
        {QUESTIONS.map((q) => (
          <div
            key={q.qId}
            className={stepCls(on(q.step), `card card-${q.tone}`)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
              padding: "22px 28px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "20px", minWidth: 0 }}>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "22px",
                  fontWeight: 800,
                  color: "var(--accent)",
                  background: "var(--bg-deep)",
                  border: "1px solid rgba(var(--accent-rgb), 0.35)",
                  borderRadius: "10px",
                  padding: "8px 16px",
                  flexShrink: 0,
                }}
              >
                {q.qId}
              </span>
              <div className="bangla" style={{ fontSize: "26px", color: "var(--cream)", lineHeight: 1.4 }}>
                {q.questionBn}
              </div>
            </div>

            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "18px",
                fontWeight: 700,
                color: "var(--cream)",
                background: "var(--bg-deep)",
                border: "1px solid var(--gray-line)",
                borderRadius: "999px",
                padding: "8px 18px",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {q.owner}
            </span>
          </div>
        ))}
      </div>

      <Chip on={on(5)} tone="orange">
        Golden Rule: Guess কোরো না — উত্তর পেলে সাথে সাথে Requirement Analysis Notes ও Jira ticket-এ লিখে রাখো।
      </Chip>
    </Frame>
  );
}
