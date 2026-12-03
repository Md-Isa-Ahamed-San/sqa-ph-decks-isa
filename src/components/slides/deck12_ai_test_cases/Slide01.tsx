"use client";

import React from "react";
import { Sparkles, ScanSearch, ShieldCheck } from "lucide-react";
import { StoryHeroSlide } from "~/components/ui/StoryHeroSlide";
import { IMG_DIR, pageNum } from "./shared";

export function Slide01() {
  return (
    <StoryHeroSlide
      eyebrow="Module 02 · Video 06"
      title={
        <>
          AI &amp; <span className="hl">Human QA</span>
        </>
      }
      titleSize={76}
      subtitleEn="AI-Assisted Test Case Generation & Human Verification"
      subtitleBn="AI আপনার Super-Fast Intern—কিন্তু Sign-Off দেওয়ার আগে Human Check বাধ্যতামূলক"
      chips={[
        { icon: Sparkles, en: "R-C-C-F Prompt", bn: "Role · Context · Criteria · Format" },
        { icon: ScanSearch, en: "Hallucination & Blind Spots", bn: "ভুল ও বাদ পড়া Edge ধরা" },
        { icon: ShieldCheck, en: "4-Step HITL Gate", bn: "Human Verification দিয়ে Final" },
      ]}
      imageSrc={`${IMG_DIR}/d12_s01_1.png`}
      imageAlt="Detailed 2D animated night office scene with a friendly white-and-cyan robot intern rapidly printing draft sheets on the left and Tariq inspecting a red-flagged sheet with a magnifying glass beside a Login screen on the right"
      pins={[
        { x: 26, y: 10.5, w: 460, title: "AI Intern · ১০ সেকেন্ডে ১০টা Draft", sub: "দ্রুত লিখে দেয়, কিন্তু ভুল থাকতে পারে", tone: "card-blue" },
        { x: 74, y: 10.5, w: 460, title: "Human QA · Production-Ready", sub: "ভুল ধরে Login Suite ফাইনাল করা", tone: "card-purple" },
      ]}
      pageNumText={pageNum(1)}
    />
  );
}
