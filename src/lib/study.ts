import fs from "node:fs";
import path from "node:path";
import { deckMetas, getDeckMeta } from "~/decks";
import type { DeckMeta } from "~/lib/types";

export type StudyDocKey = "deep-dive" | "teaching-pack" | "script-notes";

export interface StudyDocDescriptor {
  key: StudyDocKey;
  filename: string;
  label: string;
  shortLabel: string;
  subtitleBn: string;
  badge: string;
}

export const STUDY_DOC_DESCRIPTORS: StudyDocDescriptor[] = [
  {
    key: "deep-dive",
    filename: "STUDY_1_DEEP_DIVE.md",
    label: "Deep Dive",
    shortLabel: "01 · Deep Dive",
    subtitleBn: "মূল ধারণা, ISTQB নিয়ম ও Worked Examples",
    badge: "STUDY 01",
  },
  {
    key: "teaching-pack",
    filename: "STUDY_2_TEACHING_PACK.md",
    label: "Teaching Pack",
    shortLabel: "02 · Teaching Pack",
    subtitleBn: "গল্প, ভুল ধারণা, Interview Q&A ও Self-Check",
    badge: "STUDY 02",
  },
  {
    key: "script-notes",
    filename: "STUDY_3_SCRIPT_READY_NOTES.md",
    label: "Quick Notes",
    shortLabel: "03 · Quick Notes",
    subtitleBn: "সংক্ষিপ্ত রিভিশন ও Exact Cheat Sheet",
    badge: "STUDY 03",
  },
];

export interface StudyHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface StudyDoc {
  key: StudyDocKey;
  filename: string;
  label: string;
  shortLabel: string;
  subtitleBn: string;
  badge: string;
  content: string;
  wordCount: number;
  readMinutes: number;
  headings: StudyHeading[];
}

export interface StudyPack {
  meta: DeckMeta;
  docs: StudyDoc[];
  totalMinutes: number;
  prevMeta: DeckMeta | null;
  nextMeta: DeckMeta | null;
}

export interface StudyPackSummary {
  meta: DeckMeta;
  docKeys: StudyDocKey[];
  docCount: number;
  totalMinutes: number;
  previewText: string;
}

const BRIEFS_ROOT = path.join(process.cwd(), "briefs");
const CONTENT_ROOT = path.join(process.cwd(), "src", "content", "study");

function resolveStudyFile(slug: string, filename: string): string | null {
  const briefPath = path.join(BRIEFS_ROOT, slug, filename);
  if (fs.existsSync(briefPath)) return briefPath;
  const contentPath = path.join(CONTENT_ROOT, slug, filename);
  if (fs.existsSync(contentPath)) return contentPath;
  return null;
}

export function slugifyHeading(text: string): string {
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

export function extractHeadings(markdown: string): StudyHeading[] {
  const headings: StudyHeading[] = [];
  const counts = new Map<string, number>();
  let inCodeFence = false;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.startsWith("```")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line);
    if (!match) continue;

    const level = match[1]!.length as 2 | 3;
    const rawText = match[2]!.trim().replace(/\s+#+$/, "");
    const displayText = rawText
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1");

    const baseId = slugifyHeading(displayText);
    const seen = counts.get(baseId) ?? 0;
    counts.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen + 1}`;

    headings.push({ id, text: displayText, level });
  }

  return headings;
}

function countWords(text: string): number {
  const stripped = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*`|_\-]/g, " ")
    .trim();
  if (!stripped) return 0;
  return stripped.split(/\s+/).length;
}

function extractPreview(markdown: string): string {
  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (
      !line ||
      line.startsWith("#") ||
      line.startsWith(">") ||
      line.startsWith("|") ||
      line.startsWith("---") ||
      line.startsWith("```")
    ) {
      continue;
    }
    const clean = line
      .replace(/^[-*]\s+/, "")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .trim();
    if (clean.length > 24) {
      return clean.length > 155 ? `${clean.slice(0, 152)}…` : clean;
    }
  }
  return "";
}

/** Ordered list of all deck slugs that have at least one STUDY_*.md file. */
export function getStudySlugs(): string[] {
  return deckMetas
    .map((m) => m.slug)
    .filter((slug) =>
      STUDY_DOC_DESCRIPTORS.some((d) => resolveStudyFile(slug, d.filename) !== null),
    );
}

/** Load complete study pack for a single deck slug. */
export function loadStudyPack(slug: string): StudyPack | null {
  const meta = getDeckMeta(slug);
  if (!meta) return null;

  const docs: StudyDoc[] = [];
  for (const desc of STUDY_DOC_DESCRIPTORS) {
    const filePath = resolveStudyFile(slug, desc.filename);
    if (!filePath) continue;
    const content = fs.readFileSync(filePath, "utf8");
    const wordCount = countWords(content);
    const readMinutes = Math.max(2, Math.round(wordCount / 190));
    docs.push({
      ...desc,
      content,
      wordCount,
      readMinutes,
      headings: extractHeadings(content),
    });
  }

  if (docs.length === 0) return null;

  const allStudySlugs = getStudySlugs();
  const idx = allStudySlugs.indexOf(slug);
  const prevSlug = idx > 0 ? allStudySlugs[idx - 1] : null;
  const nextSlug = idx >= 0 && idx < allStudySlugs.length - 1 ? allStudySlugs[idx + 1] : null;

  return {
    meta,
    docs,
    totalMinutes: docs.reduce((sum, d) => sum + d.readMinutes, 0),
    prevMeta: prevSlug ? (getDeckMeta(prevSlug) ?? null) : null,
    nextMeta: nextSlug ? (getDeckMeta(nextSlug) ?? null) : null,
  };
}

/** Lightweight summaries for the /study hub page. */
export function getAllStudySummaries(): StudyPackSummary[] {
  const slugs = getStudySlugs();
  const summaries: StudyPackSummary[] = [];

  for (const slug of slugs) {
    const meta = getDeckMeta(slug);
    if (!meta) continue;
    const docKeys: StudyDocKey[] = [];
    let totalMinutes = 0;
    let previewText = "";

    for (const desc of STUDY_DOC_DESCRIPTORS) {
      const filePath = resolveStudyFile(slug, desc.filename);
      if (!filePath) continue;
      const content = fs.readFileSync(filePath, "utf8");
      docKeys.push(desc.key);
      totalMinutes += Math.max(2, Math.round(countWords(content) / 190));
      if (!previewText) {
        previewText = extractPreview(content);
      }
    }

    summaries.push({
      meta,
      docKeys,
      docCount: docKeys.length,
      totalMinutes,
      previewText,
    });
  }

  return summaries;
}
