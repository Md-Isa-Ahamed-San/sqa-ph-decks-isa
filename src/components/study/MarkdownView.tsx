"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

interface MarkdownViewProps {
  content: string;
  highlightQuery?: string;
}

type Block =
  | { type: "heading"; level: 1 | 2 | 3 | 4; text: string; id: string }
  | { type: "hr" }
  | { type: "code"; lang: string; code: string }
  | { type: "quote"; lines: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "list"; ordered: boolean; items: ListItem[] }
  | { type: "paragraph"; text: string };

interface ListItem {
  text: string;
  indent: number;
  marker: string;
}

function slugifyHeading(text: string): string {
  const cleaned = text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim()
    .toLowerCase();

  const ascii = cleaned
    .replace(/[^a-z0-9\u0980-\u09FF\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return ascii || "section";
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: Block[] = [];
  const headingCounts = new Map<string, number>();

  let i = 0;
  while (i < lines.length) {
    const raw = lines[i]!;
    const trimmed = raw.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i]!.trim().startsWith("```")) {
        codeLines.push(lines[i]!);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push({ type: "code", lang, code: codeLines.join("\n") });
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i += 1;
      continue;
    }

    // Heading (# .. ####)
    const hMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (hMatch) {
      const level = hMatch[1]!.length as 1 | 2 | 3 | 4;
      const text = hMatch[2]!.trim().replace(/\s+#+$/, "");
      const displayText = text
        .replace(/`([^`]+)`/g, "$1")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1");
      const baseId = slugifyHeading(displayText);
      const seen = headingCounts.get(baseId) ?? 0;
      headingCounts.set(baseId, seen + 1);
      const id = seen === 0 ? baseId : `${baseId}-${seen + 1}`;
      blocks.push({ type: "heading", level, text, id });
      i += 1;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i]!.trim().startsWith(">")) {
        qLines.push(lines[i]!.trim().replace(/^>\s?/, ""));
        i += 1;
      }
      blocks.push({ type: "quote", lines: qLines });
      continue;
    }

    // GFM Table
    if (trimmed.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]!)) {
      const headers = splitTableRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length) {
        const rowLine = lines[i]!.trim();
        if (!rowLine || !rowLine.includes("|")) break;
        rows.push(splitTableRow(rowLine));
        i += 1;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    // Ordered or Unordered List (preserving nested sub-items & continuation lines)
    const ulMatch = /^(\s*)([-*+])\s+(.+)$/.exec(raw);
    const olMatch = /^(\s*)(\d+)\.\s+(.+)$/.exec(raw);
    if (ulMatch || olMatch) {
      const ordered = Boolean(olMatch);
      const items: ListItem[] = [];
      while (i < lines.length) {
        const curr = lines[i]!;
        const currTrim = curr.trim();
        if (!currTrim) break;
        const mUl = /^(\s*)([-*+])\s+(.+)$/.exec(curr);
        const mOl = /^(\s*)(\d+)\.\s+(.+)$/.exec(curr);
        if (mUl) {
          items.push({ indent: mUl[1]!.length, marker: "•", text: mUl[3]!.trim() });
          i += 1;
          continue;
        }
        if (mOl) {
          items.push({ indent: mOl[1]!.length, marker: `${mOl[2]!}.`, text: mOl[3]!.trim() });
          i += 1;
          continue;
        }
        // Continuation line indented under previous item
        if (/^\s{2,}/.test(curr) && items.length > 0) {
          items[items.length - 1]!.text += ` ${currTrim}`;
          i += 1;
          continue;
        }
        break;
      }
      blocks.push({ type: "list", ordered, items });
      continue;
    }

    // Paragraph (join consecutive plain lines)
    const pLines: string[] = [trimmed];
    i += 1;
    while (i < lines.length) {
      const next = lines[i]!;
      const nextTrim = next.trim();
      if (
        !nextTrim ||
        nextTrim.startsWith("#") ||
        nextTrim.startsWith(">") ||
        nextTrim.startsWith("```") ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(nextTrim) ||
        /^(\s*)([-*+]|\d+\.)\s+/.test(next) ||
        (nextTrim.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]!))
      ) {
        break;
      }
      pLines.push(nextTrim);
      i += 1;
    }
    blocks.push({ type: "paragraph", text: pLines.join(" ") });
  }

  return blocks;
}

function highlightText(text: string, query?: string): React.ReactNode {
  if (!query || query.trim().length < 2) return text;
  const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const parts = text.split(regex);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark
        key={idx}
        className="rounded bg-[rgba(var(--accent-rgb),0.28)] px-0.5 text-[var(--cream)]"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

function renderInline(text: string, highlightQuery?: string): React.ReactNode {
  // Matches: `code` | **bold** | *italic* | [label](url) | bare https://url
  const tokenRegex =
    /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*|\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/[^\s)<>]+)/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <React.Fragment key={keyIdx++}>
          {highlightText(text.slice(lastIndex, match.index), highlightQuery)}
        </React.Fragment>,
      );
    }

    const token = match[0];
    if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={keyIdx++}
          className="rounded-md border border-[var(--gray-line)] bg-[var(--bg-card-2)] px-1.5 py-0.5 font-mono text-[0.86em] text-[var(--accent)]"
        >
          {highlightText(token.slice(1, -1), highlightQuery)}
        </code>,
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={keyIdx++} className="font-bold text-[var(--cream)]">
          {renderInline(token.slice(2, -2), highlightQuery)}
        </strong>,
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(
        <em key={keyIdx++} className="italic text-[var(--cream-muted)]">
          {renderInline(token.slice(1, -1), highlightQuery)}
        </em>,
      );
    } else if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(token);
      if (linkMatch) {
        nodes.push(
          <a
            key={keyIdx++}
            href={linkMatch[2]}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--blue)] underline decoration-[var(--blue)]/40 underline-offset-4 hover:decoration-[var(--blue)]"
          >
            {highlightText(linkMatch[1]!, highlightQuery)}
          </a>,
        );
      }
    } else if (token.startsWith("http")) {
      const cleanUrl = token.replace(/[.,;:]$/, "");
      const trailing = token.slice(cleanUrl.length);
      nodes.push(
        <React.Fragment key={keyIdx++}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noreferrer"
            className="break-all text-[var(--blue)] underline decoration-[var(--blue)]/40 underline-offset-4 hover:decoration-[var(--blue)]"
          >
            {cleanUrl}
          </a>
          {trailing}
        </React.Fragment>,
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <React.Fragment key={keyIdx++}>
        {highlightText(text.slice(lastIndex), highlightQuery)}
      </React.Fragment>,
    );
  }

  return nodes;
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    void navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]">
      <div className="flex items-center justify-between border-b border-[var(--gray-line)] bg-[var(--bg-card-2)]/70 px-4 py-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--cream-dim)]">
          {lang || "code"}
        </span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] text-[var(--cream-muted)] transition-colors hover:text-[var(--accent)]"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13.5px] leading-relaxed text-[var(--cream)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function MarkdownView({ content, highlightQuery }: MarkdownViewProps) {
  const blocks = useMemo(() => parseBlocks(content), [content]);

  return (
    <article className="font-bangla space-y-4 text-[16.5px] leading-[1.85] text-[var(--cream)]/95">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "heading": {
            if (block.level === 1) {
              return (
                <h1
                  key={idx}
                  id={block.id}
                  className="font-display scroll-mt-24 border-b border-[var(--gray-line)] pb-3 text-2xl font-extrabold tracking-tight text-[var(--cream)] sm:text-3xl"
                >
                  {renderInline(block.text, highlightQuery)}
                </h1>
              );
            }
            if (block.level === 2) {
              return (
                <h2
                  key={idx}
                  id={block.id}
                  className="font-display mt-9 scroll-mt-24 border-b border-[var(--gray-line)] pb-2 text-xl font-bold tracking-tight text-[var(--accent)] sm:text-[22px]"
                >
                  {renderInline(block.text, highlightQuery)}
                </h2>
              );
            }
            if (block.level === 3) {
              return (
                <h3
                  key={idx}
                  id={block.id}
                  className="font-display mt-6 scroll-mt-24 text-lg font-bold text-[var(--cream)]"
                >
                  {renderInline(block.text, highlightQuery)}
                </h3>
              );
            }
            return (
              <h4
                key={idx}
                id={block.id}
                className="font-display mt-4 scroll-mt-24 text-base font-semibold text-[var(--cream)]"
              >
                {renderInline(block.text, highlightQuery)}
              </h4>
            );
          }

          case "hr":
            return <hr key={idx} className="my-7 border-[var(--gray-line)]" />;

          case "code":
            return <CodeBlock key={idx} lang={block.lang} code={block.code} />;

          case "quote":
            return (
              <blockquote
                key={idx}
                className="my-4 space-y-1.5 rounded-r-xl border-l-4 border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.08)] px-4 py-3 text-[15.5px] text-[var(--cream)]"
              >
                {block.lines.map((line, qIdx) => (
                  <p key={qIdx}>{renderInline(line, highlightQuery)}</p>
                ))}
              </blockquote>
            );

          case "table":
            return (
              <div
                key={idx}
                className="my-5 overflow-x-auto rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/60"
              >
                <table className="w-full min-w-[540px] border-collapse text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-[var(--gray-line)] bg-[var(--bg-card-2)]/80">
                      {block.headers.map((header, hIdx) => (
                        <th
                          key={hIdx}
                          className="font-display px-4 py-3 text-sm font-bold text-[var(--accent)]"
                        >
                          {renderInline(header, highlightQuery)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--gray-line)]">
                    {block.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="transition-colors hover:bg-[rgba(var(--accent-rgb),0.05)]"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="px-4 py-3 align-top leading-relaxed text-[var(--cream)]/95"
                          >
                            {renderInline(cell, highlightQuery)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case "list":
            return (
              <ul key={idx} className="my-3 space-y-2">
                {block.items.map((item, lIdx) => {
                  const depth = Math.min(2, Math.floor(item.indent / 2));
                  const padLeft = depth === 0 ? "pl-0" : depth === 1 ? "pl-6" : "pl-11";
                  return (
                    <li key={lIdx} className={`flex items-start gap-2.5 ${padLeft}`}>
                      <span
                        className={`mt-0.5 shrink-0 font-mono text-sm font-semibold ${
                          block.ordered && depth === 0
                            ? "text-[var(--accent)]"
                            : "text-[var(--cream-dim)]"
                        }`}
                      >
                        {item.marker}
                      </span>
                      <span className="min-w-0 flex-1">{renderInline(item.text, highlightQuery)}</span>
                    </li>
                  );
                })}
              </ul>
            );

          case "paragraph":
            return (
              <p key={idx} className="text-[var(--cream)]/95">
                {renderInline(block.text, highlightQuery)}
              </p>
            );
        }
      })}
    </article>
  );
}
