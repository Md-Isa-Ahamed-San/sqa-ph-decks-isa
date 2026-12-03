"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import { IconBadge } from "~/components/ui/Icon";

export interface HeroChip {
  icon: LucideIcon;
  en: string;
  bn: string;
  enIsBangla?: boolean;
  bnIsEnglish?: boolean;
}

export interface HeroPin {
  /** Horizontal center % inside the 1280×720 artwork frame. */
  x: number;
  /** Vertical center % inside the 1280×720 artwork frame. */
  y: number;
  /** Pin width in px. */
  w: number;
  title: string;
  sub?: string;
  tone?: "card-blue" | "card-purple" | "card-red" | "card-green" | "card-orange";
}

export interface StoryHeroSlideProps {
  eyebrow: string;
  title: React.ReactNode;
  titleSize?: number;
  subtitleEn: string;
  subtitleBn: string;
  chips: HeroChip[];
  imageSrc: string;
  imageAlt: string;
  pins: HeroPin[];
  pageNumText: string;
  /**
   * Renders a clean opaque dark top caption band inside the 1280×720 frame
   * (useful when the image has a dark top margin or baked header markers).
   */
  topBand?: boolean;
}

/**
 * Unified 1920×1080 Story Hero Slide for Decks 04–12.
 * Strict safe area (x: 100–1820, y: 64–940) with a guaranteed 44px gap between
 * the 396px left narrative column and the 1280×720 framed artwork.
 */
export function StoryHeroSlide({
  eyebrow,
  title,
  titleSize = 78,
  subtitleEn,
  subtitleBn,
  chips,
  imageSrc,
  imageAlt,
  pins,
  pageNumText,
  topBand = false,
}: StoryHeroSlideProps) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        padding: "56px 100px 116px 100px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Top Bar: Module Eyebrow Pill + Brand Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          flexShrink: 0,
        }}
      >
        <div
          className="reveal d1"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            padding: "7px 16px",
            borderRadius: "999px",
            background: "var(--purple-bg)",
            border: "1px solid var(--purple-border)",
            fontFamily: "var(--font-mono)",
            fontSize: "15px",
            fontWeight: 700,
            letterSpacing: "1.4px",
            textTransform: "uppercase",
            color: "var(--accent)",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "999px",
              background: "var(--accent)",
              display: "inline-block",
            }}
          />
          {eyebrow}
        </div>

        <div className="slide-brand-logo reveal d1">
          <img
            src="/ph-logo-svg/Main-White.svg"
            alt="Programming Hero"
            style={{ height: "38px", width: "auto", display: "block", opacity: 0.95 }}
          />
        </div>
      </div>

      {/* Main 2-Column Hero Stage: 396px Text + 44px Gap + 1280px Artwork = 1720px */}
      <div
        style={{
          margin: "auto 0",
          display: "grid",
          gridTemplateColumns: "396px 1280px",
          gap: "44px",
          alignItems: "center",
          width: "1720px",
        }}
      >
        {/* Left Narrative Column (flush 720px height matching artwork) */}
        <div
          style={{
            height: "720px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minWidth: 0,
          }}
        >
          <div>
            <h1
              className="slide-title reveal-left d2"
              style={{
                fontSize: `${titleSize}px`,
                letterSpacing: "-2.5px",
                lineHeight: 0.98,
                marginBottom: "18px",
              }}
            >
              {title}
            </h1>

            <div
              className="reveal-left d2"
              style={{
                width: "56px",
                height: "4px",
                borderRadius: "999px",
                background: "var(--accent)",
                marginBottom: "18px",
              }}
            />

            <p
              className="body-text reveal-left d3"
              style={{
                fontSize: "22px",
                color: "var(--cream)",
                fontWeight: 600,
                lineHeight: 1.35,
                marginBottom: "10px",
              }}
            >
              {subtitleEn}
            </p>

            <p
              className="bangla reveal-left d4"
              style={{
                fontSize: "20px",
                color: "var(--cream-muted)",
                lineHeight: 1.5,
              }}
            >
              {subtitleBn}
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {chips.map((c, i) => (
              <div
                key={c.en}
                className={`card reveal d${5 + i}`}
                style={{
                  padding: "15px 18px",
                  borderRadius: "14px",
                  borderLeft: "3px solid var(--accent)",
                  display: "flex",
                  gap: "14px",
                  alignItems: "center",
                }}
              >
                <IconBadge icon={c.icon} size="md" tone="accent" />
                <div style={{ minWidth: 0 }}>
                  <div
                    className={c.enIsBangla ? "bangla" : undefined}
                    style={{
                      fontFamily: c.enIsBangla ? "var(--font-bangla)" : "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "21px",
                      color: "var(--cream)",
                      lineHeight: 1.3,
                    }}
                  >
                    {c.en}
                  </div>
                  <div
                    className={c.bnIsEnglish ? undefined : "bangla"}
                    style={{
                      fontFamily: c.bnIsEnglish ? "var(--font-display)" : "var(--font-bangla)",
                      fontSize: "18px",
                      color: "var(--cream-muted)",
                      lineHeight: 1.4,
                      marginTop: "2px",
                    }}
                  >
                    {c.bn}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Cinema-Framed 1280×720 Artwork */}
        <div
          className="reveal-scale d3"
          style={{
            position: "relative",
            width: "1280px",
            height: "720px",
            borderRadius: "24px",
            overflow: "hidden",
            border: "1px solid rgba(var(--accent-rgb), 0.35)",
            background: "var(--bg-deep)",
            boxShadow:
              "0 28px 68px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(var(--accent-rgb), 0.12)",
          }}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />

          {topBand ? (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "13.5%",
                background: "var(--bg-deep)",
                borderBottom: "1px solid rgba(var(--accent-rgb), 0.22)",
                pointerEvents: "none",
              }}
            />
          ) : (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "150px",
                background:
                  "linear-gradient(to bottom, rgba(0, 0, 0, 0.52) 0%, transparent 100%)",
                pointerEvents: "none",
              }}
            />
          )}

          {pins.map((p) => (
            <div
              key={`${p.x}-${p.y}-${p.title}`}
              style={{
                position: "absolute",
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${p.w}px`,
                transform: "translate(-50%, -50%)",
                zIndex: 2,
              }}
            >
              <div
                className={`card ${p.tone ?? "card-purple"}`}
                style={{
                  padding: p.sub ? "10px 18px" : "11px 20px",
                  textAlign: "center",
                  background: "var(--bg-card)",
                  borderRadius: "14px",
                  boxShadow: "0 12px 30px rgba(0, 0, 0, 0.55)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "23px",
                    color: "var(--cream)",
                    lineHeight: 1.25,
                  }}
                >
                  {p.title}
                </div>
                {p.sub && (
                  <div
                    className="bangla"
                    style={{
                      fontSize: "19px",
                      color: "var(--cream-muted)",
                      lineHeight: 1.35,
                      marginTop: "2px",
                    }}
                  >
                    {p.sub}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <span className="page-num" style={{ zIndex: 2 }}>
        {pageNumText}
      </span>
    </div>
  );
}
