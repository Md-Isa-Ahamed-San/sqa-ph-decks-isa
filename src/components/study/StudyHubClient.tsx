"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Clock,
  FileText,
  FlaskConical,
  ListChecks,
  Search,
  X,
} from "lucide-react";
import type { StudyDocKey, StudyPackSummary } from "~/lib/study";
import { useTheme } from "~/components/viewer/ThemeContext";
import { ThemeButton } from "~/components/ui/ThemeButton";

interface StudyHubClientProps {
  summaries: StudyPackSummary[];
  scriptSlugs: string[];
}

const pad = (n: number) => String(n).padStart(2, "0");

const DOC_LABELS: Record<StudyDocKey, string> = {
  "deep-dive": "01 · Deep Dive",
  "teaching-pack": "02 · Teaching Pack",
  "script-notes": "03 · Quick Notes",
};

export function StudyHubClient({ summaries, scriptSlugs }: StudyHubClientProps) {
  const [query, setQuery] = useState("");
  const [activeModule, setActiveModule] = useState<number | null>(null);
  const { isLight } = useTheme();

  const modules = useMemo(
    () => [...new Set(summaries.map((s) => s.meta.module))].sort((a, b) => a - b),
    [summaries],
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return summaries.filter(
      ({ meta, previewText }) =>
        (activeModule === null || meta.module === activeModule) &&
        (!q ||
          meta.title.toLowerCase().includes(q) ||
          meta.titleBn.toLowerCase().includes(q) ||
          meta.tags.some((t) => t.toLowerCase().includes(q)) ||
          previewText.toLowerCase().includes(q) ||
          String(meta.videoNo).includes(q)),
    );
  }, [summaries, query, activeModule]);

  return (
    <main className="min-h-screen bg-[var(--bg-deep)] text-[var(--cream)] antialiased transition-colors">
      {/* Top Sticky Nav */}
      <nav className="sticky top-0 z-20 border-b border-[var(--gray-line)] bg-[var(--bg-deep)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <img
                src={isLight ? "/ph-logo-svg/Main-Dark.svg" : "/ph-logo-svg/Main-White.svg"}
                alt="Programming Hero"
                className="h-7 w-auto"
              />
              <span className="hidden font-mono text-xs text-[var(--cream-muted)] sm:inline">
                Study Materials Hub
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--cream-muted)] transition-colors hover:text-[var(--cream)]"
            >
              <ListChecks className="h-3.5 w-3.5 text-[var(--accent)]" />
              Curriculum
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--cream-muted)] transition-colors hover:text-[var(--cream)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Decks
            </Link>
            <Link
              href="/practice"
              className="hidden items-center gap-1.5 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--cream-muted)] transition-colors hover:text-[var(--cream)] sm:inline-flex"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              Practice App
            </Link>
            <ThemeButton />
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
        <header className="mb-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--purple-border)] bg-[var(--purple-bg)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            <BookOpen className="h-3.5 w-3.5" />
            Deep Dive · Teaching Pack · Quick Notes
          </div>
          <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            SQA <span className="text-[var(--accent)]">Study Materials</span>
          </h1>
          <p className="font-bangla mt-1.5 text-sm text-[var(--cream-muted)]">
            প্রতিটা লেসনের গভীর ধারণা, real-world গল্প, ভুল ধারণা, Interview Q&A এবং সংক্ষিপ্ত Cheat Sheet — English + বাংলা
          </p>
        </header>

        {/* Search & Module Filter */}
        <div className="mb-6 flex flex-col gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--cream-dim)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search study packs by topic, বাংলা title, tag (e.g. STLC, Agile, BVA, AI)..."
              aria-label="Search study packs"
              className="w-full rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] py-2.5 pl-10 pr-10 text-sm text-[var(--cream)] placeholder-[var(--cream-dim)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--cream-dim)] hover:text-[var(--cream)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveModule(null)}
              aria-pressed={activeModule === null}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                activeModule === null
                  ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.15)] text-[var(--accent)]"
                  : "border-[var(--gray-line)] bg-[var(--bg-card)] text-[var(--cream-muted)] hover:text-[var(--cream)]"
              }`}
            >
              All ({summaries.length})
            </button>
            {modules.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setActiveModule(m)}
                aria-pressed={activeModule === m}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  activeModule === m
                    ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.15)] text-[var(--accent)]"
                    : "border-[var(--gray-line)] bg-[var(--bg-card)] text-[var(--cream-muted)] hover:text-[var(--cream)]"
                }`}
              >
                M{pad(m)}
              </button>
            ))}
            <span className="ml-auto font-mono text-xs text-[var(--cream-dim)]">
              Showing {filtered.length} of {summaries.length} study packs ({filtered.length * 3} docs)
            </span>
          </div>
        </div>

        {/* Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-10 text-center">
            <p className="font-semibold">No study packs match &ldquo;{query}&rdquo;</p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-lg border border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.15)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent)]"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filtered.map(({ meta, docKeys, totalMinutes, previewText }) => (
              <div
                key={meta.slug}
                className="flex flex-col rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-5 transition-all hover:border-[rgba(var(--accent-rgb),0.5)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)]">
                    M{pad(meta.module)} · V{pad(meta.videoNo)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--cream-muted)]">
                    <Clock className="h-3.5 w-3.5" />
                    {docKeys.length} docs · ~{totalMinutes} min
                  </span>
                </div>

                <h2 className="font-display mt-2 text-lg font-bold leading-snug text-[var(--cream)]">
                  {meta.title}
                </h2>
                <p className="font-bangla mt-0.5 text-sm text-[var(--cream-muted)]">
                  {meta.titleBn}
                </p>
                {previewText && (
                  <p className="font-bangla mt-3 line-clamp-2 text-xs leading-relaxed text-[var(--cream-dim)]">
                    {previewText}
                  </p>
                )}

                {/* Direct Jump Pills to each of the 3 Study Docs */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {docKeys.map((key) => (
                    <Link
                      key={key}
                      href={`/study/${meta.slug}?tab=${key}`}
                      className="rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--cream-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {DOC_LABELS[key]}
                    </Link>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  <Link
                    href={`/study/${meta.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-2 font-mono text-xs font-semibold text-[var(--accent-contrast-text)] transition-opacity hover:opacity-90"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Read Study Pack
                  </Link>
                  <Link
                    href={`/deck/${meta.slug}`}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--gray-line)] px-3 py-2 font-mono text-xs font-semibold text-[var(--cream)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Deck <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  {scriptSlugs.includes(meta.slug) && (
                    <Link
                      href={`/script/${meta.slug}`}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--gray-line)] px-3 py-2 font-mono text-xs font-semibold text-[var(--cream)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <FileText className="h-3.5 w-3.5" /> Script
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
