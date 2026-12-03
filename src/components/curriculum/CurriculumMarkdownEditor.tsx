"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, Download, Eye, FileCode2, RotateCcw, Save } from "lucide-react";
import { MarkdownView } from "~/components/study/MarkdownView";

interface CurriculumMarkdownEditorProps {
  markdown: string;
  onApplyMarkdown: (nextMarkdown: string) => void;
}

export function CurriculumMarkdownEditor({
  markdown,
  onApplyMarkdown,
}: CurriculumMarkdownEditorProps) {
  const [draft, setDraft] = useState(markdown);
  const [pane, setPane] = useState<"split" | "edit" | "preview">("split");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDraft(markdown);
  }, [markdown]);

  const isDirty = draft !== markdown;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const handleDownload = () => {
    const blob = new Blob([draft], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "MASTER_CURRICULUM_AND_VIDEO_PLAN.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)]">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gray-line)] bg-[var(--bg-deep)]/60 px-4 py-3">
        <div className="flex items-center gap-1.5">
          {(
            [
              ["split", "Split View"],
              ["edit", "Markdown Only"],
              ["preview", "Rendered Preview"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPane(id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                pane === id
                  ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.15)] text-[var(--accent)]"
                  : "border-[var(--gray-line)] bg-[var(--bg-card)] text-[var(--cream-muted)] hover:text-[var(--cream)]"
              }`}
            >
              {id === "preview" ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <FileCode2 className="h-3.5 w-3.5" />
              )}
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-xs text-[var(--cream-muted)] hover:text-[var(--cream)]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy .md"}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-xs text-[var(--cream-muted)] hover:text-[var(--cream)]"
          >
            <Download className="h-3.5 w-3.5" />
            Download .md
          </button>
          {isDirty && (
            <button
              type="button"
              onClick={() => setDraft(markdown)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-xs text-[var(--cream-muted)] hover:text-[var(--cream)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Revert
            </button>
          )}
          <button
            type="button"
            disabled={!isDirty}
            onClick={() => onApplyMarkdown(draft)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent-contrast-text)] transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            <Save className="h-3.5 w-3.5" />
            Apply & Sync
          </button>
        </div>
      </div>

      {/* Panes */}
      <div
        className={`grid ${
          pane === "split" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {pane !== "preview" && (
          <div className={pane === "split" ? "border-b border-[var(--gray-line)] lg:border-r lg:border-b-0" : ""}>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              spellCheck={false}
              aria-label="Master curriculum raw markdown"
              className="h-[72vh] w-full resize-none bg-[var(--bg-deep)] p-4 font-mono text-xs leading-relaxed text-[var(--cream)] focus:outline-none"
            />
          </div>
        )}
        {pane !== "edit" && (
          <div className="h-[72vh] overflow-y-auto p-6">
            <MarkdownView content={draft} />
          </div>
        )}
      </div>
    </div>
  );
}
