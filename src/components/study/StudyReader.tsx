"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  FileText,
  List,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { StudyDocKey, StudyPack } from "~/lib/study";
import { MarkdownView } from "./MarkdownView";
import { useTheme } from "~/components/viewer/ThemeContext";
import { ThemeButton } from "~/components/ui/ThemeButton";

interface StudyReaderProps {
  pack: StudyPack;
  hasScript: boolean;
  initialTab?: StudyDocKey;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function StudyReader({ pack, hasScript, initialTab }: StudyReaderProps) {
  const defaultKey: StudyDocKey =
    (initialTab && pack.docs.some((d) => d.key === initialTab) ? initialTab : pack.docs[0]?.key) ??
    "deep-dive";

  const [activeKey, setActiveKey] = useState<StudyDocKey>(defaultKey);
  const [searchQuery, setSearchQuery] = useState("");
  const [tocOpen, setTocOpen] = useState(false);
  const { isLight } = useTheme();

  useEffect(() => {
    // Allow deep-linking via ?tab=teaching-pack or ?tab=script-notes on client navigation
    try {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab") as StudyDocKey | null;
      if (tabParam && pack.docs.some((d) => d.key === tabParam)) {
        setActiveKey(tabParam);
      }
    } catch {}
  }, [pack.docs]);

  const handleSelectTab = (key: StudyDocKey) => {
    setActiveKey(key);
    setTocOpen(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", key);
      window.history.replaceState({}, "", url.toString());
    } catch {}
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeDoc = useMemo(
    () => pack.docs.find((d) => d.key === activeKey) ?? pack.docs[0]!,
    [pack.docs, activeKey],
  );

  const matchCount = useMemo(() => {
    const q = searchQuery.trim();
    if (q.length < 2) return 0;
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matches = activeDoc.content.match(new RegExp(escaped, "gi"));
    return matches ? matches.length : 0;
  }, [activeDoc.content, searchQuery]);

  return (
    <main className="min-h-screen bg-[var(--bg-deep)] text-[var(--cream)] antialiased transition-colors">
      {/* Top Sticky Nav */}
      <nav className="sticky top-0 z-30 border-b border-[var(--gray-line)] bg-[var(--bg-deep)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src={isLight ? "/ph-logo-svg/Main-Dark.svg" : "/ph-logo-svg/Main-White.svg"}
                alt="Programming Hero"
                className="h-7 w-auto"
              />
            </Link>
            <span className="hidden h-4 w-px bg-[var(--gray-line)] sm:inline-block" />
            <Link
              href="/study"
              className="hidden items-center gap-1.5 font-mono text-xs text-[var(--cream-muted)] transition-colors hover:text-[var(--accent)] sm:inline-flex"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Study Hub
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/deck/${pack.meta.slug}`}
              className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent-contrast-text)] transition-opacity hover:opacity-90"
            >
              Deck <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {hasScript && (
              <Link
                href={`/script/${pack.meta.slug}`}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--cream)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FileText className="h-3.5 w-3.5" /> Script
              </Link>
            )}
            <ThemeButton />
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 pb-20 pt-7 sm:px-6">
        {/* Breadcrumb */}
        <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--cream-muted)]">
          <Link
            href="/"
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Decks
          </Link>
          <span className="text-[var(--cream-dim)]">/</span>
          <Link href="/study" className="transition-colors hover:text-[var(--accent)]">
            Study Hub
          </Link>
          <span className="text-[var(--cream-dim)]">/</span>
          <span className="text-[var(--accent)]">
            M{pad(pack.meta.module)} · V{pad(pack.meta.videoNo)}
          </span>
        </div>

        {/* Hero Header */}
        <header className="mb-6 rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--purple-border)] bg-[var(--purple-bg)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              <Sparkles className="h-3 w-3" />
              Module {pad(pack.meta.module)} · Video {pad(pack.meta.videoNo)} · Study Pack
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--cream-muted)]">
              <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
              {pack.docs.length} docs · ~{pack.totalMinutes} min total read
            </span>
          </div>

          <h1 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[var(--cream)] sm:text-3xl">
            {pack.meta.title}
          </h1>
          <p className="font-bangla mt-1 text-base text-[var(--cream-muted)]">
            {pack.meta.titleBn}
          </p>

          {/* 3 Study Pack Tabs */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {pack.docs.map((doc) => {
              const active = doc.key === activeDoc.key;
              return (
                <button
                  key={doc.key}
                  type="button"
                  onClick={() => handleSelectTab(doc.key)}
                  aria-pressed={active}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                    active
                      ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.14)] shadow-sm"
                      : "border-[var(--gray-line)] bg-[var(--bg-deep)]/60 hover:border-[rgba(var(--accent-rgb),0.45)]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-wider ${
                        active ? "text-[var(--accent)]" : "text-[var(--cream-dim)]"
                      }`}
                    >
                      {doc.badge}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--cream-muted)]">
                      ~{doc.readMinutes} min
                    </span>
                  </div>
                  <span className="font-display mt-1 text-sm font-bold text-[var(--cream)]">
                    {doc.label}
                  </span>
                  <span className="font-bangla mt-0.5 line-clamp-1 text-xs text-[var(--cream-muted)]">
                    {doc.subtitleBn}
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Main Content + Sticky TOC Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_270px]">
          {/* Left: Search bar + Rendered Markdown Document */}
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--cream-dim)]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Highlight inside ${activeDoc.label} (e.g. ISTQB, BVA, Login, interview)...`}
                  aria-label="Highlight text in study document"
                  className="w-full rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] py-2 pl-10 pr-24 text-sm text-[var(--cream)] placeholder-[var(--cream-dim)] focus:border-[var(--accent)] focus:outline-none"
                />
                {searchQuery.trim().length >= 2 && (
                  <span className="pointer-events-none absolute right-9 top-1/2 -translate-y-1/2 font-mono text-[11px] text-[var(--accent)]">
                    {matchCount} match{matchCount === 1 ? "" : "es"}
                  </span>
                )}
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear highlight"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--cream-dim)] hover:text-[var(--cream)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Mobile TOC toggle */}
              {activeDoc.headings.length > 0 && (
                <button
                  type="button"
                  onClick={() => setTocOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] px-3 py-2 font-mono text-xs text-[var(--cream-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] lg:hidden"
                >
                  <List className="h-3.5 w-3.5" />
                  Sections ({activeDoc.headings.length})
                </button>
              )}
            </div>

            {/* Mobile collapsible TOC */}
            {tocOpen && activeDoc.headings.length > 0 && (
              <div className="mb-4 rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-4 lg:hidden">
                <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  On this page
                </div>
                <nav className="flex flex-col gap-1.5">
                  {activeDoc.headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      onClick={() => setTocOpen(false)}
                      className={`font-bangla text-xs leading-snug text-[var(--cream-muted)] transition-colors hover:text-[var(--accent)] ${
                        h.level === 3 ? "pl-3 text-[11px]" : "font-medium"
                      }`}
                    >
                      {h.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* Document Body Card */}
            <div className="rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-5 sm:p-8 lg:p-10">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gray-line)] pb-3 font-mono text-[11px] text-[var(--cream-dim)]">
                <span>{activeDoc.filename}</span>
                <span>
                  {activeDoc.wordCount.toLocaleString()} words · ~{activeDoc.readMinutes} min read
                </span>
              </div>
              <MarkdownView content={activeDoc.content} highlightQuery={searchQuery} />
            </div>

            {/* Prev / Next Study Pack Navigation */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {pack.prevMeta ? (
                <Link
                  href={`/study/${pack.prevMeta.slug}`}
                  className="group flex flex-col rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--accent)]"
                >
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--cream-dim)]">
                    <ArrowLeft className="h-3.5 w-3.5" /> Previous Study Pack · M{pad(pack.prevMeta.module)} V{pad(pack.prevMeta.videoNo)}
                  </span>
                  <span className="font-display mt-1 text-sm font-bold text-[var(--cream)] group-hover:text-[var(--accent)]">
                    {pack.prevMeta.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {pack.nextMeta ? (
                <Link
                  href={`/study/${pack.nextMeta.slug}`}
                  className="group flex flex-col items-end rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-4 text-right transition-colors hover:border-[var(--accent)]"
                >
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--cream-dim)]">
                    Next Study Pack · M{pad(pack.nextMeta.module)} V{pad(pack.nextMeta.videoNo)}{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-display mt-1 text-sm font-bold text-[var(--cream)] group-hover:text-[var(--accent)]">
                    {pack.nextMeta.title}
                  </span>
                </Link>
              ) : null}
            </div>
          </div>

          {/* Right Sticky TOC Sidebar (Desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-4">
              <div className="mb-3 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                <List className="h-3.5 w-3.5" />
                On this page
              </div>
              {activeDoc.headings.length === 0 ? (
                <p className="font-mono text-xs text-[var(--cream-dim)]">No subsections</p>
              ) : (
                <nav className="flex flex-col gap-1.5">
                  {activeDoc.headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className={`font-bangla rounded-md px-2 py-1 text-xs leading-snug text-[var(--cream-muted)] transition-colors hover:bg-[rgba(var(--accent-rgb),0.1)] hover:text-[var(--accent)] ${
                        h.level === 3 ? "pl-4 text-[11px] text-[var(--cream-dim)]" : "font-medium"
                      }`}
                    >
                      {h.text}
                    </a>
                  ))}
                </nav>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
