"use client";

import React from "react";
import { Table2, MinusCircle, GitCommitHorizontal } from "lucide-react";
import { StoryHeroSlide } from "~/components/ui/StoryHeroSlide";
import { IMG_DIR, pageNum } from "./shared";

export function Slide01() {
  return (
    <StoryHeroSlide
      eyebrow="Module 02 · Video 05"
      title={
        <>
          Decision <span className="hl">&amp; State</span>
        </>
      }
      titleSize={74}
      subtitleEn="Decision Table & State Transition Testing"
      subtitleBn="অনেকগুলো condition আর আগের state দেখে smart test design"
      chips={[
        { icon: Table2, en: "Decision Table (2^N)", bn: "অনেক Condition একসাথে" },
        { icon: MinusCircle, en: "Don't-Care (-)", bn: "Duplicate Rule কমানো" },
        { icon: GitCommitHorizontal, en: "State Diagram & Traps", bn: "Valid ও Invalid Transition" },
      ]}
      imageSrc={`${IMG_DIR}/d11_s01_1.png`}
      imageAlt="Detailed 2D animated night café scene with Sadia checking three discount cards at the counter on the left and a barista raising a stop hand to block cancelling a cooking coffee order on the right"
      pins={[
        { x: 24, y: 11, w: 430, title: "3 Combo Rules", sub: "কফি ফ্রি না 20% Off?", tone: "card-purple" },
        { x: 72, y: 11, w: 460, title: "Order State Flow", sub: "Cooking-এ Cancel Blocked!", tone: "card-blue" },
      ]}
      pageNumText={pageNum(1)}
    />
  );
}
