"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, BookOpen, FileText, FlaskConical, ListChecks, Command, X } from "lucide-react";
import type { DeckMeta } from "~/lib/types";
import { useTheme } from "~/components/viewer/ThemeContext";
import { ThemeButton } from "~/components/ui/ThemeButton";

interface DeckSearchListProps {
  decks: DeckMeta[];
  scriptSlugs: string[];
  studySlugs: string[];
}

const pad = (n: number) => String(n).padStart(2, "0");

const chip = (active: boolean) =>
  `rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
    active
      ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.15)] text-[var(--accent)]"
      : "border-[var(--gray-line)] bg-[var(--bg-card)] text-[var(--cream-muted)] hover:text-[var(--cream)]"
  }`;

export function DeckSearchList({ decks, scriptSlugs, studySlugs }: DeckSearchListProps) {
  const [query, setQuery] = useState("");
  const [activeModule, setModule] = useState<number | null>(null);
  const [scriptOnly, setScriptOnly] = useState(false);
  const [studyOnly, setStudyOnly] = useState(false);
  const { isLight } = useTheme();

  const modules = useMemo(() => [...new Set(decks.map((d) => d.module))].sort((a, b) => a - b), [decks]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return decks.filter(
      (d) =>
        (activeModule === null || d.module === activeModule) &&
        (!scriptOnly || scriptSlugs.includes(d.slug)) &&
        (!studyOnly || studySlugs.includes(d.slug)) &&
        (!q ||
          d.title.toLowerCase().includes(q) ||
          d.titleBn.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q)) ||
          d.slug.toLowerCase().includes(q) ||
          String(d.videoNo).includes(q)),
    );
  }, [decks, scriptSlugs, studySlugs, query, activeModule, scriptOnly, studyOnly]);

  const reset = () => {
    setQuery("");
    setModule(null);
    setScriptOnly(false);
    setStudyOnly(false);
  };

  return (
    <main className="min-h-screen bg-[var(--bg-deep)] text-[var(--cream)] antialiased transition-colors">
      {/* Nav */}
      <nav className="sticky top-0 z-20 border-b border-[var(--gray-line)] bg-[var(--bg-deep)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src={isLight ? "/ph-logo-svg/Main-Dark.svg" : "/ph-logo-svg/Main-White.svg"}
              alt="Programming Hero"
              className="h-7 w-auto"
            />
            <span className="hidden font-mono text-xs text-[var(--cream-muted)] sm:inline">
              SQA Slide Hub
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/curriculum" className={`${chip(false)} inline-flex items-center gap-1.5`}>
              <ListChecks className="h-3.5 w-3.5 text-[var(--accent)]" />
              Curriculum
            </Link>
            <Link href="/study" className={`${chip(false)} inline-flex items-center gap-1.5`}>
              <BookOpen className="h-3.5 w-3.5" />
              Study Hub
            </Link>
            <Link href="/practice" className={`${chip(false)} inline-flex items-center gap-1.5`}>
              <FlaskConical className="h-3.5 w-3.5" />
              Practice App
            </Link>
            <ThemeButton />
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6">
        {/* Hero */}
        <header className="mb-6">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            SQA Slide <span className="text-[var(--accent)]">Presentations</span>
          </h1>
          <p className="mt-1.5 text-sm text-[var(--cream-muted)]">
            {decks.length} decks · 1920×1080 · English + বাংলা
          </p>
        </header>

        {/* Toolbar */}
        <div className="mb-5 flex flex-col gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--cream-dim)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, বাংলা title, tag or video no..."
              aria-label="Search decks"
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
            <button type="button" onClick={() => setModule(null)} className={chip(activeModule === null)} aria-pressed={activeModule === null}>
              All
            </button>
            {modules.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setModule(m)}
                className={chip(activeModule === m)}
                aria-pressed={activeModule === m}
              >
                M{pad(m)}
              </button>
            ))}
            <span className="mx-1 h-5 w-px bg-[var(--gray-line)]" />
            <button
              type="button"
              onClick={() => setScriptOnly((v) => !v)}
              className={`${chip(scriptOnly)} inline-flex items-center gap-1.5`}
              aria-pressed={scriptOnly}
            >
              <FileText className="h-3.5 w-3.5" />
              Has script
            </button>
            <button
              type="button"
              onClick={() => setStudyOnly((v) => !v)}
              className={`${chip(studyOnly)} inline-flex items-center gap-1.5`}
              aria-pressed={studyOnly}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Has study ({studySlugs.length})
            </button>
            <span className="ml-auto font-mono text-xs text-[var(--cream-dim)]">
              Showing {filtered.length} of {decks.length}
            </span>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-10 text-center">
            <p className="font-semibold">No decks match these filters</p>
            <p className="font-bangla mt-1 text-sm text-[var(--cream-muted)]">অন্য keyword দিয়ে search করো বা filter reset করো</p>
            <button type="button" onClick={reset} className={`${chip(true)} mt-4`}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((deck) => (
              <div
                key={deck.slug}
                className="group flex flex-col rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-4 transition-all hover:-translate-y-0.5 hover:border-[rgba(var(--accent-rgb),0.5)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent)]">
                    M{pad(deck.module)} · V{pad(deck.videoNo)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--cream-muted)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    Published
                  </span>
                </div>

                <h2 className="font-display mt-2 line-clamp-2 text-base font-bold leading-snug">{deck.title}</h2>
                <p className="font-bangla mt-0.5 line-clamp-1 text-sm text-[var(--cream-muted)]">{deck.titleBn}</p>

                <div className="mt-auto flex gap-2 pt-4">
                  <Link
                    href={`/deck/${deck.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent-contrast-text)] transition-opacity hover:opacity-90"
                  >
                    Deck <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  {scriptSlugs.includes(deck.slug) && (
                    <Link
                      href={`/script/${deck.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-[var(--gray-line)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--cream)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <FileText className="h-3.5 w-3.5" /> Script
                    </Link>
                  )}
                  {studySlugs.includes(deck.slug) && (
                    <Link
                      href={`/study/${deck.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-[var(--purple-border)] bg-[var(--purple-bg)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
                    >
                      <BookOpen className="h-3.5 w-3.5" /> Study
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Shortcuts */}
        <footer className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--gray-line)] pt-4 font-mono text-[11px] text-[var(--cream-dim)]">
          <span className="inline-flex items-center gap-1.5">
            <Command className="h-3.5 w-3.5" /> Deck shortcuts
          </span>
          {[
            ["Space / →", "Next"],
            ["←", "Prev"],
            ["F", "Fullscreen"],
            ["T", "Themes"],
          ].map(([k, label]) => (
            <span key={k}>
              <kbd className="rounded border border-[var(--gray-line)] bg-[var(--bg-card)] px-1.5 py-0.5 text-[var(--cream-muted)]">{k}</kbd>{" "}
              {label}
            </span>
          ))}
        </footer>
      </div>
    </main>
  );
}
