import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BRIEFS_DIR = path.join(ROOT, "briefs");
const TARGET_DIR = path.join(ROOT, "src", "content", "study");

const STUDY_FILES = [
  "STUDY_1_DEEP_DIVE.md",
  "STUDY_2_TEACHING_PACK.md",
  "STUDY_3_SCRIPT_READY_NOTES.md",
];

if (!fs.existsSync(BRIEFS_DIR)) {
  console.log("briefs/ not found — skipping study sync (using existing src/content/study/).");
  process.exit(0);
}

fs.mkdirSync(TARGET_DIR, { recursive: true });

let copiedDecks = 0;
let copiedFiles = 0;

const entries = fs.readdirSync(BRIEFS_DIR, { withFileTypes: true });
const activeSlugs = new Set();

for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  const slug = entry.name;
  const srcDeckDir = path.join(BRIEFS_DIR, slug);
  const found = STUDY_FILES.filter((f) => fs.existsSync(path.join(srcDeckDir, f)));
  if (found.length === 0) continue;

  activeSlugs.add(slug);
  const dstDeckDir = path.join(TARGET_DIR, slug);
  fs.mkdirSync(dstDeckDir, { recursive: true });

  for (const file of found) {
    fs.copyFileSync(path.join(srcDeckDir, file), path.join(dstDeckDir, file));
    copiedFiles += 1;
  }
  copiedDecks += 1;
}

// Remove any stale study folders no longer present in briefs/
for (const existing of fs.readdirSync(TARGET_DIR, { withFileTypes: true })) {
  if (existing.isDirectory() && !activeSlugs.has(existing.name)) {
    fs.rmSync(path.join(TARGET_DIR, existing.name), { recursive: true, force: true });
  }
}

console.log(`Synced ${copiedFiles} study files across ${copiedDecks} decks into src/content/study/`);

const DOCS_CURRICULUM = path.join(ROOT, "docs", "MASTER_CURRICULUM_AND_VIDEO_PLAN.md");
const CONTENT_CURRICULUM_DIR = path.join(ROOT, "src", "content", "curriculum");
const CONTENT_CURRICULUM = path.join(CONTENT_CURRICULUM_DIR, "MASTER_CURRICULUM_AND_VIDEO_PLAN.md");

if (fs.existsSync(DOCS_CURRICULUM)) {
  fs.mkdirSync(CONTENT_CURRICULUM_DIR, { recursive: true });
  fs.copyFileSync(DOCS_CURRICULUM, CONTENT_CURRICULUM);
  console.log("Synced docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md into src/content/curriculum/");
}
