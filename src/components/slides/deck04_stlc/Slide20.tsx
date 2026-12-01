"use client";

import React from "react";

import { Frame, Sheet, type SheetRow } from "./shared";

const HEAD = ["SECTION","LOGIN PLAN"];
const ROWS: SheetRow[] = [
  {
    cells: [
      "Objective",
      "Login feature যাচাই করা"
    ],
    step: 1
  },
  {
    cells: [
      "Scope",
      "In: valid/invalid login, 5-attempt lock · Out: password reset"
    ],
    step: 2
  },
  {
    cells: [
      "Approach / Environment",
      "Manual functional testing · staging, Chrome + Firefox"
    ],
    step: 3
  },
  {
    cells: [
      "Test data / Roles",
      "rahim@test.com / Pass@123 + আলাদা lock account · QA লেখে ও চালায়, Dev bug fix করে"
    ],
    step: 4
  },
  {
    cells: [
      "Entry/Exit / Risks",
      "আগের মতো · lock-এ account locked হয়; requirement বদলাতে পারে"
    ],
    step: 5
  },
  {
    cells: [
      "Deliverables / Estimate",
      "test cases, Bug Reports, Summary Report · ≈ ৭ ঘণ্টা (উদাহরণ)"
    ],
    step: 6
  }
];

export function Slide20() {
  return (
    <Frame n={20} eyebrow="Demo" title={<>Login-এর <span className="hl">Test Plan</span></>} bn="section ধরে ধরে ভরি">
      <Sheet head={HEAD} rows={ROWS} widths="1fr 3fr" mono={[]} />

    </Frame>
  );
}
