"use client";

import React from "react";
import { Layers, Box, LogIn } from "lucide-react";
import { StoryHeroSlide } from "~/components/ui/StoryHeroSlide";
import { IMG_DIR, pageNum } from "./shared";

export function Slide01() {
  return (
    <StoryHeroSlide
      eyebrow="Module 01 · Video 05"
      title={
        <>
          Test <span className="hl">Level</span>
        </>
      }
      titleSize={84}
      subtitleEn="Testing Levels & Box Approaches"
      subtitleBn="কত বড় অংশ test করছি, আর ভেতর কতটুকু দেখছি"
      chips={[
        { icon: Layers, en: "৪টা Level", bn: "কত বড় অংশ test করছি", enIsBangla: true },
        { icon: Box, en: "৩টা Box", bn: "ভেতরের code কতটুকু দেখছি", enIsBangla: true },
        { icon: LogIn, en: "একটাই Login", bn: "পুরোটা একটা feature দিয়ে", enIsBangla: true },
      ]}
      imageSrc={`${IMG_DIR}/d05_s01_1.png`}
      imageAlt="Split comparison showing unit tests passing locally on the left while Login fails on the right"
      pins={[
        { x: 25, y: 12, w: 420, title: "Unit test pass", sub: "Developer বলল সব ঠিক", tone: "card-green" },
        { x: 75, y: 12, w: 430, title: "Login কাজ করছে না", sub: "Real screen-এ দেখা গেল", tone: "card-red" },
      ]}
      pageNumText={pageNum(1)}
    />
  );
}
