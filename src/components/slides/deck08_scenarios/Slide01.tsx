"use client";

import React from "react";
import { Map, GitBranch, TableProperties } from "lucide-react";
import { StoryHeroSlide } from "~/components/ui/StoryHeroSlide";
import { IMG_DIR, pageNum } from "./shared";

export function Slide01() {
  return (
    <StoryHeroSlide
      eyebrow="Module 02 · Video 02"
      title={
        <>
          Test <span className="hl">Scenario</span>
        </>
      }
      titleSize={80}
      subtitleEn="Test Scenario Identification & Matrix"
      subtitleBn="Detailed Test Case-এর আগে পুরো Checkout-এর map বানানো"
      chips={[
        { icon: Map, en: "Scenario vs Test Case", bn: "What বনাম How" },
        { icon: GitBranch, en: "Deriving Scenarios", bn: "Requirement থেকে ৪ ধাপ" },
        { icon: TableProperties, en: "Scenario Matrix", bn: "Checkout Coverage Sheet" },
      ]}
      imageSrc={`${IMG_DIR}/d08_s01_1.png`}
      imageAlt="Detailed 2D animated split scene showing Nadia and friends writing a Cox's Bazar trip checklist notebook on the left and Nadia planning E-Commerce Checkout scenarios at her desk on the right"
      topBand
      pins={[
        { x: 26, y: 6.8, w: 480, title: "Trip Checklist · কী কী জায়গায় যাব", tone: "card-blue" },
        { x: 74, y: 6.8, w: 480, title: "Checkout · কী কী test করব", tone: "card-purple" },
      ]}
      pageNumText={pageNum(1)}
    />
  );
}
