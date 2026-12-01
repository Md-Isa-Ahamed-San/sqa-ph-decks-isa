"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { useStep } from "~/components/viewer/StepContext";
import { Icon, IconBadge } from "~/components/ui/Icon";
import { StepStyle, stepCls } from "~/components/slides/deck02_sdlc/shared";

export { FramedImage, Pin } from "~/components/slides/deck03_agile/shared";
export { StepStyle, stepCls, Icon, IconBadge };

export const TOTAL = 23;
export const IMG_DIR = "/slides/04_stlc_test_deliverables_basic_test_planning";

export type Tone = "green" | "blue" | "orange" | "purple" | "red";

/** Returns `on(n)`: true once step n is reached (always true in export). */
export function useOn() {
  const { currentStep, isExport } = useStep();
  return (n: number) => isExport || currentStep >= n;
}

export const pageNum = (n: number) => `${String(n).padStart(2, "0")} / ${TOTAL}`;

export function Frame({
  n, eyebrow, title, bn, zoom = 1.4, children,
}: { n: number; eyebrow: string; title: React.ReactNode; bn: string; zoom?: number; children: React.ReactNode }) {
  return (
    <div className="slide-pad" style={{ paddingBottom: "140px" }}>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">{eyebrow}</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>{title}</h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>{bn}</div>
      <div style={{ margin: "auto 0", zoom, display: "flex", flexDirection: "column", gap: "18px" }}>{children}</div>
      <span className="page-num">{pageNum(n)}</span>
    </div>
  );
}

/** Image-slide header (the picture is positioned absolutely under it). */
export function ImageHeader({ n, eyebrow, title, bn }: { n: number; eyebrow: string; title: React.ReactNode; bn: string }) {
  return (
    <>
      <StepStyle />
      <div className="slide-eyebrow reveal d1">{eyebrow}</div>
      <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>{title}</h2>
      <div className="bangla reveal d3" style={{ color: "var(--cream-muted)" }}>{bn}</div>
      <span className="page-num">{pageNum(n)}</span>
    </>
  );
}

export interface CardItem {
  icon?: LucideIcon;
  title: string;
  bn?: string;
  lines?: string[];
  mono?: string[];
  tone?: Tone;
  step?: number;
  span?: number;
  more?: { step: number; mono?: string[]; lines?: string[] };
  num?: number;
}

export function Chip({ on, tone = "orange", children }: { on: boolean; tone?: Tone; children: React.ReactNode }) {
  return (
    <div className={stepCls(on, `card card-${tone}`)} style={{ padding: "14px 24px" }}>
      <span className="bangla" style={{ color: "var(--cream)", fontSize: "21px" }}>{children}</span>
    </div>
  );
}

function CardBody({ it, on, compact, onMore, minH = 0 }: { it: CardItem; on: boolean; compact?: boolean; onMore: boolean; minH?: number }) {
  const t = compact ? 28 : 30;
  return (
    <div className={stepCls(on, `card card-${it.tone ?? "green"}`)} style={{ padding: compact ? "16px 14px" : "20px 22px", flex: 1, minWidth: 0, minHeight: minH ? `${minH}px` : undefined }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
        {it.icon && <IconBadge icon={it.icon} size={compact ? "md" : "lg"} tone="accent" />}
        {it.num !== undefined && (
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "20px", color: "var(--cream-muted)" }}>PHASE {it.num}</span>
        )}
      </div>
      <div className="card-title" style={{ fontSize: `${t}px`, marginBottom: "6px" }}>{it.title}</div>
      {it.lines?.map((l) => (
        <div key={l} style={{ fontFamily: "var(--font-display)", fontSize: compact ? "23px" : "25px", color: "var(--cream)", lineHeight: 1.4 }}>{l}</div>
      ))}
      {it.mono?.map((m) => (
        <div key={m} style={{ fontFamily: "var(--font-mono)", fontSize: compact ? "20px" : "22px", color: "var(--orange)", marginTop: "6px", wordBreak: "break-word" }}>{m}</div>
      ))}
      {it.more && (
        <div className={stepCls(onMore, "")} style={{ marginTop: "6px", display: onMore ? "block" : "none" }}>
          {it.more.mono?.map((m) => (
            <div key={m} style={{ fontFamily: "var(--font-mono)", fontSize: "22px", color: "var(--orange)", marginTop: "6px" }}>{m}</div>
          ))}
        </div>
      )}
      {it.bn && <div className="bangla" style={{ color: "var(--cream-muted)", fontSize: compact ? "22px" : "24px", marginTop: "8px" }}>{it.bn}</div>}
    </div>
  );
}

/** Grid of step-revealed cards. `auto` shows everything without clicks. */
export function Grid({ items, cols, auto }: { items: CardItem[]; cols: number; auto?: boolean }) {
  const on = useOn();
  // single-row grids get taller cards so the block fills the free area
  const minH = items.length <= cols ? (cols >= 3 ? 300 : 340) : 0;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: "18px" }}>
      {items.map((it, i) => (
        <div key={it.title} style={{ gridColumn: `span ${it.span ?? 1}`, display: "flex" }}>
          <CardBody it={it} on={auto || on(it.step ?? i + 1)} onMore={auto || on(it.more?.step ?? 99)} minH={minH} />
        </div>
      ))}
    </div>
  );
}

/** Left-to-right lane of cards with arrows between them. */
export function Lane({ items }: { items: CardItem[] }) {
  const on = useOn();
  if (items.length > 4) {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "18px" }}>
        {items.map((it, i) => (
          <CardBody key={it.title} it={it} on={on(it.step ?? i + 1)} onMore={false} minH={250} />
        ))}
      </div>
    );
  }
  const compact = false;
  return (
    <div style={{ display: "flex", alignItems: "stretch", gap: "8px" }}>
      {items.map((it, i) => (
        <React.Fragment key={it.title}>
          {i > 0 && (
            <div className={stepCls(on(it.step ?? i + 1), "")} style={{ display: "flex", alignItems: "center" }}>
              <Icon icon={ArrowRight} size="md" tone="muted" />
            </div>
          )}
          <CardBody it={it} on={on(it.step ?? i + 1)} compact={compact} onMore={false} minH={items.some((x) => x.lines) ? 300 : 260} />
        </React.Fragment>
      ))}
    </div>
  );
}

export interface SheetRow { cells: string[]; step: number; tone?: "red" | "green" }

/** Sheet-style table; header always visible, rows appear per step. */
export function Sheet({ head, rows, widths, mono }: { head: string[]; rows: SheetRow[]; widths: string; mono?: number[] }) {
  const on = useOn();
  const grid = { display: "grid", gridTemplateColumns: widths, gap: "0", alignItems: "center" } as const;
  return (
    <div className="card" style={{ padding: "8px 0", overflow: "hidden" }}>
      <div style={{ ...grid, padding: "10px 22px", borderBottom: "1px solid var(--gray-line)" }}>
        {head.map((h) => (
          <div key={h} style={{ fontFamily: "var(--font-mono)", fontSize: "16px", color: "var(--cream-muted)", letterSpacing: "1px" }}>{h}</div>
        ))}
      </div>
      {rows.map((r) => (
        <div
          key={r.cells[0]}
          className={stepCls(on(r.step), "")}
          style={{ ...grid, padding: "14px 22px", borderBottom: "1px solid var(--gray-line)", background: r.tone === "red" ? "var(--red-bg)" : undefined }}
        >
          {r.cells.map((c, ci) => (
            <div
              key={`${r.cells[0]}-${ci}`}
              className={mono?.includes(ci) ? undefined : "bangla"}
              style={{
                fontFamily: mono?.includes(ci) ? "var(--font-mono)" : undefined,
                fontSize: mono?.includes(ci) ? "18px" : "21px",
                color: mono?.includes(ci) ? "var(--orange)" : "var(--cream)",
                paddingRight: "14px",
              }}
            >
              {c}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
