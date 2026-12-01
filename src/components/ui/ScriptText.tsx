import React from "react";

// 1 **important** · 2 {stage direction} · 3 English run · 4 Bangla number
const TOKEN =
  /\*\*(.+?)\*\*|\{(.+?)\}|([A-Za-z0-9]+(?:[-'&.+/][A-Za-z0-9]+)*(?:\s+[A-Za-z0-9]+(?:[-'&.+/][A-Za-z0-9]+)*)*)|([০-৯]+(?:[.,][০-৯]+)*)/g;

export function ScriptText({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const [, bold, stage, en, num] = m;
    if (bold) out.push(<strong key={i} className="font-bold text-amber-300">{bold}</strong>);
    else if (stage) out.push(<span key={i} className="mx-1 inline-block select-none rounded border border-rose-400/30 bg-rose-500/10 px-1.5 font-mono text-[0.65em] leading-6 text-rose-300">▶ {stage}</span>);
    else if (en) out.push(<span key={i} className="font-medium text-sky-300">{en}</span>);
    else if (num) out.push(<span key={i} className="font-semibold text-emerald-300">{num}</span>);
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
