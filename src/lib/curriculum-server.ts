import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { deckMetas, scriptRegistry } from "~/decks";
import { getStudySlugs } from "~/lib/study";
import {
  EMPTY_PROGRESS,
  parseCurriculumMarkdown,
  type CurriculumData,
  type CurriculumProgressState,
  type LinkedDeckResource,
} from "~/lib/curriculum";

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, "docs");
const DOCS_CURRICULUM_PATH = path.join(DOCS_DIR, "MASTER_CURRICULUM_AND_VIDEO_PLAN.md");
const CONTENT_DIR = path.join(ROOT, "src", "content", "curriculum");
const CONTENT_CURRICULUM_PATH = path.join(CONTENT_DIR, "MASTER_CURRICULUM_AND_VIDEO_PLAN.md");
const PROGRESS_JSON_PATH = path.join(CONTENT_DIR, "curriculum-progress.json");

export interface LoadedCurriculumPayload {
  data: CurriculumData;
  rawMarkdown: string;
  progress: CurriculumProgressState;
  contentHash: string;
  sourcePath: "docs" | "content";
  linkedResources: LinkedDeckResource[];
}

function hashContent(content: string): string {
  return crypto.createHash("sha256").update(content).digest("hex").slice(0, 12);
}

export function getLinkedDeckResources(): LinkedDeckResource[] {
  const scriptSlugs = new Set(Object.keys(scriptRegistry));
  const studySlugs = new Set(getStudySlugs());

  return deckMetas.map((meta) => ({
    slug: meta.slug,
    module: meta.module,
    videoNo: meta.videoNo,
    title: meta.title,
    status: meta.status,
    hasScript: scriptSlugs.has(meta.slug),
    hasStudy: studySlugs.has(meta.slug),
  }));
}

export function readCurriculumMarkdown(): { markdown: string; sourcePath: "docs" | "content" } {
  if (fs.existsSync(DOCS_CURRICULUM_PATH)) {
    return {
      markdown: fs.readFileSync(DOCS_CURRICULUM_PATH, "utf8"),
      sourcePath: "docs",
    };
  }
  if (fs.existsSync(CONTENT_CURRICULUM_PATH)) {
    return {
      markdown: fs.readFileSync(CONTENT_CURRICULUM_PATH, "utf8"),
      sourcePath: "content",
    };
  }
  throw new Error("MASTER_CURRICULUM_AND_VIDEO_PLAN.md not found in docs/ or src/content/curriculum/");
}

export function readCurriculumProgress(): CurriculumProgressState {
  try {
    if (fs.existsSync(PROGRESS_JSON_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(PROGRESS_JSON_PATH, "utf8")) as Partial<CurriculumProgressState>;
      return {
        updatedAt: parsed.updatedAt ?? "",
        videos: parsed.videos ?? {},
        modulePracticalDone: parsed.modulePracticalDone ?? {},
        practiceEnvDone: parsed.practiceEnvDone ?? {},
      };
    }
  } catch {
    // Fall back to empty progress if file is malformed
  }
  return { ...EMPTY_PROGRESS };
}

export function loadCurriculumServer(): LoadedCurriculumPayload {
  const { markdown, sourcePath } = readCurriculumMarkdown();
  const progress = readCurriculumProgress();
  const data = parseCurriculumMarkdown(markdown, progress);
  const linkedResources = getLinkedDeckResources();

  return {
    data,
    rawMarkdown: markdown,
    progress,
    contentHash: hashContent(markdown),
    sourcePath,
    linkedResources,
  };
}

export interface SaveCurriculumResult {
  persistedToDisk: boolean;
  updatedDocsFile: boolean;
  updatedContentFile: boolean;
  updatedProgressFile: boolean;
  contentHash: string;
  savedAt: string;
  reason?: string;
}

export function saveCurriculumToDisk(
  markdown: string | undefined,
  progress: CurriculumProgressState,
): SaveCurriculumResult {
  const savedAt = new Date().toISOString();
  const contentHash = markdown
    ? hashContent(markdown)
    : hashContent(readCurriculumMarkdown().markdown);
  let updatedDocsFile = false;
  let updatedContentFile = false;
  let updatedProgressFile = false;

  try {
    if (typeof markdown === "string") {
      // Write to docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md when docs directory exists (local dev)
      if (fs.existsSync(DOCS_DIR)) {
        fs.writeFileSync(DOCS_CURRICULUM_PATH, markdown, "utf8");
        updatedDocsFile = true;
      }

      // Also keep bundled src/content/curriculum/ copy in sync
      fs.mkdirSync(CONTENT_DIR, { recursive: true });
      fs.writeFileSync(CONTENT_CURRICULUM_PATH, markdown, "utf8");
      updatedContentFile = true;
    } else {
      fs.mkdirSync(CONTENT_DIR, { recursive: true });
    }

    const progressPayload: CurriculumProgressState = {
      ...progress,
      updatedAt: savedAt,
    };
    fs.writeFileSync(PROGRESS_JSON_PATH, `${JSON.stringify(progressPayload, null, 2)}\n`, "utf8");
    updatedProgressFile = true;

    return {
      persistedToDisk: true,
      updatedDocsFile,
      updatedContentFile,
      updatedProgressFile,
      contentHash,
      savedAt,
    };
  } catch (err) {
    // Expected on read-only serverless environments like Vercel
    const reason = err instanceof Error ? err.message : "Read-only filesystem";
    return {
      persistedToDisk: false,
      updatedDocsFile,
      updatedContentFile,
      updatedProgressFile,
      contentHash,
      savedAt,
      reason,
    };
  }
}
