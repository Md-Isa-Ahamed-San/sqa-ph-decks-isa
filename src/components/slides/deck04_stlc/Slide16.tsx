"use client";

import React from "react";
import { FileSearch, ClipboardList, FileCheck, Server, Bug, Archive } from "lucide-react";
import { Frame, Lane, type CardItem } from "./shared";

const ITEMS: CardItem[] = [
  {
    icon: FileSearch,
    title: "Requirement Analysis",
    lines: [
      "প্রশ্নের list",
      "testable requirement list"
    ],
    tone: "purple"
  },
  {
    icon: ClipboardList,
    title: "Test Planning",
    lines: [
      "Test Plan",
      "estimation"
    ],
    tone: "blue"
  },
  {
    icon: FileCheck,
    title: "Test Case Development",
    lines: [
      "test case",
      "test data"
    ],
    tone: "green"
  },
  {
    icon: Server,
    title: "Test Environment Setup",
    lines: [
      "environment ready",
      "(নিশ্চিতকরণ)"
    ],
    tone: "orange"
  },
  {
    icon: Bug,
    title: "Test Execution",
    lines: [
      "execution result",
      "Bug Reports"
    ],
    tone: "red"
  },
  {
    icon: Archive,
    title: "Test Closure",
    lines: [
      "Test Summary Report",
      "lessons learned"
    ],
    tone: "purple"
  }
];

export function Slide16() {
  return (
    <Frame n={16} eyebrow="Deliverables" title={<>প্রতিটা phase থেকে <span className="hl">কিছু বের হয়</span></>} bn="এগুলোই QA-র কাজের প্রমাণ" zoom={1.25}>
      <Lane items={ITEMS} />

    </Frame>
  );
}
