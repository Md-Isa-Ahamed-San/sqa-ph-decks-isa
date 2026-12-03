"use client";

import React from "react";
import { FileCheck2, ShieldCheck, GitCompareArrows } from "lucide-react";
import { StoryHeroSlide } from "~/components/ui/StoryHeroSlide";
import { IMG_DIR, pageNum } from "./shared";

export function Slide01() {
  return (
    <StoryHeroSlide
      eyebrow="Module 02 · Video 03"
      title={
        <>
          Test <span className="hl">Cases</span>
        </>
      }
      titleSize={84}
      subtitleEn="Standard Template, Priority & Traceability"
      subtitleBn="ভাসা-ভাসা নোট না, exact recipe card-এর মতো repeatable Test Case"
      chips={[
        { icon: FileCheck2, en: "Standard Template", bn: "৬টা Essential Attribute" },
        { icon: ShieldCheck, en: "Positive vs Negative", bn: "Expected Error = PASS" },
        { icon: GitCompareArrows, en: "Priority & RTM", bn: "Impact × Likelihood ও Coverage" },
      ]}
      imageSrc={`${IMG_DIR}/d09_s01_1.png`}
      imageAlt="Detailed 2D animated split scene showing Farhan tasting salty half-cooked biryani while his little brother holds a vague sticky note on the left, and Farhan holding a structured 3-zone Test Case blueprint beside a Login screen on the right"
      topBand
      pins={[
        { x: 26, y: 6.8, w: 500, title: "Vague Note → Biryani Disaster", tone: "card-red" },
        { x: 74, y: 6.8, w: 500, title: "Test Case Blueprint · Login & Reg", tone: "card-purple" },
      ]}
      pageNumText={pageNum(1)}
    />
  );
}
