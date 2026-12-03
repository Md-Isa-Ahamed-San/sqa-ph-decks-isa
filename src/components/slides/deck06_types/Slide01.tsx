"use client";

import React from "react";
import { CircleCheck, Gauge, Bot } from "lucide-react";
import { StoryHeroSlide } from "~/components/ui/StoryHeroSlide";
import { IMG_DIR, pageNum } from "./shared";

export function Slide01() {
  return (
    <StoryHeroSlide
      eyebrow="Module 01 · Video 06"
      title={
        <>
          Test <span className="hl">Type</span>
        </>
      }
      titleSize={84}
      subtitleEn="Testing Types & Manual vs Automation"
      subtitleBn="Software-কে আমরা কী কী প্রশ্ন করি"
      chips={[
        { icon: CircleCheck, en: "কাজ করে?", bn: "Functional", enIsBangla: true, bnIsEnglish: true },
        { icon: Gauge, en: "কত ভালো?", bn: "Non-functional", enIsBangla: true, bnIsEnglish: true },
        { icon: Bot, en: "কে চালাবে?", bn: "Manual বা Automation", enIsBangla: true },
      ]}
      imageSrc={`${IMG_DIR}/d06_s01_1.png`}
      imageAlt="Split comparison showing Login working functionally on the left while taking 25 seconds to load on the right"
      pins={[
        { x: 28, y: 10, w: 360, title: "কাজ করে", tone: "card-green" },
        { x: 73, y: 10, w: 440, title: "২৫ সেকেন্ড লাগে", tone: "card-red" },
      ]}
      pageNumText={pageNum(1)}
    />
  );
}
