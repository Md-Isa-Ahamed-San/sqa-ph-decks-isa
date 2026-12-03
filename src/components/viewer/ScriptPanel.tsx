"use client";

import React, { useEffect, useRef, useState } from "react";
import { loadScript } from "~/decks";
import type { ScriptSlide } from "~/lib/script";
import { ScriptText } from "~/components/ui/ScriptText";

export const SCRIPT_PANEL_WIDTH = 384;

interface ScriptPanelProps {
  slug: string;
  slideIndex: number;
  totalSlides: number;
  /** 0-based script part to show up to (currentStep - initialStep) */
  part: number;
  /** parts the slide expects (totalSteps - initialStep + 1) */
  expectedParts: number;
}

export function ScriptPanel({ slug, slideIndex, totalSlides, part, expectedParts }: ScriptPanelProps) {
  const [script, setScript] = useState<ScriptSlide[] | null | undefined>(undefined);
  const currentRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    let alive = true;
    void loadScript(slug).then((s) => alive && setScript(s));
    return () => {
      alive = false;
    };
  }, [slug]);

  useEffect(() => {
    currentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [slideIndex, part, script]);

  const entry = script?.[slideIndex];
  const parts = entry ? entry.text.replace(/`/g, "").split(/\s*\{click\}\s*/) : [];
  const synced = parts.length === expectedParts;
  const lengthMismatch = !!script && script.length !== totalSlides;

  return (
    <aside
      className="fixed right-0 top-0 bottom-10 z-40 flex flex-col border-l border-white/10 bg-stage-bg"
      style={{ width: SCRIPT_PANEL_WIDTH }}
    >
      <header className="shrink-0 border-b border-white/10 px-6 py-3">
        <div className="font-mono text-xs font-bold uppercase tracking-widest text-qa-cyan">
          Script · Slide {slideIndex + 1}
          {synced && parts.length > 1 && ` · Part ${Math.min(part + 1, parts.length)}/${parts.length}`}
        </div>
        {entry && <div className="mt-1 text-sm text-slate-400">{entry.title}</div>}
        {lengthMismatch && (
          <div className="mt-1 text-xs text-amber-300">
            ⚠ Script has {script.length} entries, deck has {totalSlides} slides: text may be on the wrong slide
          </div>
        )}
        {entry && !synced && (
          <div className="mt-1 text-xs text-amber-300">
            ⚠ {parts.length} script parts vs {expectedParts} slide steps: showing full text
          </div>
        )}
      </header>

      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-[22px] leading-[1.6] text-slate-100">
        {script === undefined && <p className="text-slate-500">Loading…</p>}
        {script === null && <p className="text-slate-500">No script for this deck.</p>}
        {script && !entry && <p className="text-slate-500">No script for this slide.</p>}
        {entry &&
          // newest part first, so the current text sits at the top
          (synced ? parts.slice(0, part + 1).reverse() : [parts.join(" {click} ")]).map((t, i) => {
            const isCurrent = i === 0;
            return (
              <React.Fragment key={i}>
                <p
                  ref={isCurrent ? currentRef : undefined}
                  className={`bangla transition-opacity duration-300 ${isCurrent ? "" : "opacity-35"}`}
                >
                  <ScriptText text={t} />
                </p>
                {isCurrent && synced && part < parts.length - 1 && (
                  <p className="font-mono text-sm text-rose-300">▶ Press Next for part {part + 2}</p>
                )}
              </React.Fragment>
            );
          })}
      </div>
    </aside>
  );
}
