"use client";

import React from "react";
import { Search, FileText, ListChecks } from "lucide-react";
import { StoryHeroSlide } from "~/components/ui/StoryHeroSlide";
import { IMG_DIR, pageNum } from "./shared";

export function Slide01() {
  return (
    <StoryHeroSlide
      eyebrow="Module 02 · Video 01"
      title={
        <>
          User <span className="hl">Stories</span>
        </>
      }
      titleSize={82}
      subtitleEn="Requirements Analysis & Acceptance Criteria"
      subtitleBn="Code শুরু হওয়ার আগেই সব কথা clear করার কৌশল"
      chips={[
        { icon: Search, en: "Requirements Analysis", bn: "Code-এর আগেই ভুল ধরা" },
        { icon: FileText, en: "User Stories", bn: "কে, কী, কেন" },
        { icon: ListChecks, en: "Given-When-Then", bn: "Exact Done checklist" },
      ]}
      imageSrc={`${IMG_DIR}/d07_s01_1.png`}
      imageAlt="Detailed 2D animated split scene showing Tanvir in an oversized yellow shirt at a Dhaka Eid tailor shop on the left and puzzling over an unclear Login requirement at his night desk on the right"
      topBand
      pins={[
        { x: 26, y: 6.8, w: 460, title: "Vague Order → ভুল শার্ট", tone: "card-blue" },
        { x: 74, y: 6.8, w: 510, title: "Unclear Requirement → ভুল Login", tone: "card-purple" },
      ]}
      pageNumText={pageNum(1)}
    />
  );
}
