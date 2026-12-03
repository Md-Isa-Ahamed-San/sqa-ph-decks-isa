"use client";

import React from "react";
import { DoorOpen, FileText, Sigma } from "lucide-react";
import { StoryHeroSlide } from "~/components/ui/StoryHeroSlide";
import { IMG_DIR, pageNum } from "./shared";

export function Slide01() {
  return (
    <StoryHeroSlide
      eyebrow="Module 01 · Video 04"
      title={<span className="hl">STLC</span>}
      titleSize={92}
      subtitleEn="Test Deliverables & Basic Test Planning"
      subtitleBn="Testing-এর নিজের step-by-step process"
      chips={[
        { icon: DoorOpen, en: "Phases + Entry/Exit", bn: "ছয়টা phase আর শুরু-শেষের শর্ত" },
        { icon: FileText, en: "Test Plan + Deliverables", bn: "Plan আর কাজের প্রমাণ" },
        { icon: Sigma, en: "RTM + Estimation", bn: "Requirement link আর সময়ের আন্দাজ" },
      ]}
      imageSrc={`${IMG_DIR}/d04_s01_1.png`}
      imageAlt="Before and after STLC comparison showing random clicking chaos versus a structured six-phase STLC workflow"
      pins={[
        { x: 25, y: 88, w: 400, title: "এলোমেলো click", sub: "Random clicking", tone: "card-red" },
        { x: 75, y: 88, w: 400, title: "STLC", sub: "ধাপে ধাপে process", tone: "card-green" },
      ]}
      pageNumText={pageNum(1)}
    />
  );
}
