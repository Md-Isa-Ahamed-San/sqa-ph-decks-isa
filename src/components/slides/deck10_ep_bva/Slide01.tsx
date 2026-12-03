"use client";

import React from "react";
import { LayoutGrid, ScanLine, TableProperties } from "lucide-react";
import { StoryHeroSlide } from "~/components/ui/StoryHeroSlide";
import { IMG_DIR, pageNum } from "./shared";

export function Slide01() {
  return (
    <StoryHeroSlide
      eyebrow="Module 02 · Video 04"
      title={
        <>
          EP &amp; <span className="hl">BVA</span>
        </>
      }
      titleSize={86}
      subtitleEn="Equivalence Partitioning & Boundary Value Analysis"
      subtitleBn="হাজারটা input না—smart group আর border-এ bug ধরা"
      chips={[
        { icon: LayoutGrid, en: "Equivalence Partitioning", bn: "Valid ও Invalid Group (Class)" },
        { icon: ScanLine, en: "2-Point & 3-Point BVA", bn: "Border-এর Off-by-One Bug ধরা" },
        { icon: TableProperties, en: "Age, Amount & Password", bn: "৩টা Real Field-এ হাতে-কলমে" },
      ]}
      imageSrc={`${IMG_DIR}/d10_s01_1.png`}
      imageAlt="Detailed 2D animated scene of Nabila at a night theme-park roller-coaster height gate with three colour bands and riders demonstrating valid, invalid, and exact boundary heights"
      pins={[
        { x: 24, y: 8.5, w: 450, title: "Height Gate (120–190 cm)", sub: "৩টা Zone + ২টা Exact Edge", tone: "card-blue" },
        { x: 66, y: 8.5, w: 410, title: "Smart Form Testing", sub: "Age · Amount · Password", tone: "card-purple" },
      ]}
      pageNumText={pageNum(1)}
    />
  );
}
