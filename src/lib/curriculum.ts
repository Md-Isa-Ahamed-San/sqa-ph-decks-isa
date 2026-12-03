export type VideoStatus = "todo" | "in-progress" | "done";

export interface VideoMilestones {
  slides: boolean;
  script: boolean;
  recorded: boolean;
  study: boolean;
}

export interface CurriculumBullet {
  id: string;
  text: string;
  isWalkthrough: boolean;
  done: boolean;
}

export interface CurriculumVideo {
  id: string;
  videoNo: number;
  title: string;
  coreFocus: string;
  keyDeliverable: string;
  bullets: CurriculumBullet[];
  status: VideoStatus;
  milestones: VideoMilestones;
  notes: string;
}

export interface CurriculumModule {
  id: string;
  moduleNo: number;
  title: string;
  flow: string;
  practicalLabel: "Practical" | "Final Project";
  practical: string;
  practicalDone: boolean;
  videos: CurriculumVideo[];
}

export interface CurriculumWeek {
  id: string;
  title: string;
  isBonus: boolean;
  modules: CurriculumModule[];
}

export interface PracticeEnvItem {
  id: string;
  text: string;
  done: boolean;
}

export interface CurriculumData {
  title: string;
  subtitle: string;
  courseFlow: string;
  practiceEnvHeading: string;
  practiceEnvIntro: string;
  practiceEnvItems: PracticeEnvItem[];
  practiceEnvFooter: string;
  weeks: CurriculumWeek[];
}

export interface VideoProgressEntry {
  status: VideoStatus;
  milestones: VideoMilestones;
  notes: string;
  bulletDoneIds: string[];
}

export interface CurriculumProgressState {
  updatedAt: string;
  videos: Record<string, VideoProgressEntry>;
  modulePracticalDone: Record<string, boolean>;
  practiceEnvDone: Record<string, boolean>;
}

export interface LinkedDeckResource {
  slug: string;
  module: number;
  videoNo: number;
  title: string;
  status: string;
  hasScript: boolean;
  hasStudy: boolean;
}

export const EMPTY_MILESTONES: VideoMilestones = {
  slides: false,
  script: false,
  recorded: false,
  study: false,
};

export const EMPTY_PROGRESS: CurriculumProgressState = {
  updatedAt: "",
  videos: {},
  modulePracticalDone: {},
  practiceEnvDone: {},
};

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function unescapeMarkdown(text: string): string {
  return text
    .replace(/\\([()#*_\[\]])/g, "$1")
    .replace(/\s+$/g, "")
    .trim();
}

function stripOuterBold(text: string): string {
  const trimmed = text.trim();
  const match = /^\*\*(.+)\*\*$/.exec(trimmed);
  return match ? match[1]!.trim() : trimmed;
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => unescapeMarkdown(cell.trim()));
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function makeVideoId(moduleNo: number, videoNo: number): string {
  return `m${pad2(moduleNo)}-v${pad2(videoNo)}`;
}

function makeModuleId(moduleNo: number): string {
  return `m${pad2(moduleNo)}`;
}

function makeBulletId(videoId: string, index: number): string {
  return `${videoId}-b${pad2(index + 1)}`;
}

/**
 * Parses MASTER_CURRICULUM_AND_VIDEO_PLAN.md into structured CurriculumData
 * and optionally hydrates completion/progress state.
 */
export function parseCurriculumMarkdown(
  markdown: string,
  progress?: CurriculumProgressState | null,
): CurriculumData {
  const lines = markdown.split(/\r?\n/);

  let title = "SQA Fundamentals & Test Case Video & Slides List Design";
  let subtitle = "Master Course Structure & Curriculum Overview";
  let courseFlow = "";
  let practiceEnvHeading = "Course Practice Environment (decide and prepare before recording)";
  let practiceEnvIntro = "";
  const practiceEnvItems: PracticeEnvItem[] = [];
  let practiceEnvFooter = "";
  const weeks: CurriculumWeek[] = [];

  let inHeaderOverview = true;
  let inPracticeEnv = false;
  let currentWeek: CurriculumWeek | null = null;
  let currentModule: CurriculumModule | null = null;
  let currentVideo: CurriculumVideo | null = null;
  let inTable = false;

  const ensureWeek = (weekTitle: string, isBonus: boolean): CurriculumWeek => {
    const id = isBonus ? `bonus-${weeks.length + 1}` : `week-${weeks.length + 1}`;
    const w: CurriculumWeek = { id, title: weekTitle, isBonus, modules: [] };
    weeks.push(w);
    return w;
  };

  for (let i = 0; i < lines.length; i += 1) {
    const rawLine = lines[i]!;
    const trimmed = rawLine.trim();

    if (!trimmed) {
      inTable = false;
      continue;
    }

    // Main title (first H1 before any Week)
    const h1Match = /^#\s+(.+)$/.exec(trimmed);
    if (h1Match) {
      const headingText = unescapeMarkdown(stripOuterBold(h1Match[1]!));
      if (inHeaderOverview && !/^Week\s+\d+/i.test(headingText) && !/^Bonus/i.test(headingText)) {
        title = headingText;
        continue;
      }
      inHeaderOverview = false;
      inPracticeEnv = false;
      inTable = false;
      currentModule = null;
      currentVideo = null;
      currentWeek = ensureWeek(headingText, /^Bonus/i.test(headingText));
      continue;
    }

    // H2 heading: Subtitle OR Bonus Week OR Module
    const h2Match = /^##\s+(.+)$/.exec(trimmed);
    if (h2Match) {
      const headingText = unescapeMarkdown(stripOuterBold(h2Match[1]!));

      if (inHeaderOverview && !/^Module\s+\d+/i.test(headingText) && !/^Bonus/i.test(headingText)) {
        subtitle = headingText;
        continue;
      }

      if (/^Bonus\b/i.test(headingText)) {
        inHeaderOverview = false;
        inPracticeEnv = false;
        inTable = false;
        currentModule = null;
        currentVideo = null;
        currentWeek = ensureWeek(headingText, true);
        continue;
      }

      const modMatch = /^Module\s+(\d+)\s*:\s*(.+)$/i.exec(headingText);
      if (modMatch) {
        inHeaderOverview = false;
        inPracticeEnv = false;
        inTable = false;
        currentVideo = null;
        if (!currentWeek) {
          currentWeek = ensureWeek("Course Modules", false);
        }
        const moduleNo = Number.parseInt(modMatch[1]!, 10);
        const cleanTitle = modMatch[2]!
          .replace(/\s*[—–-]\s*Master Video\s*&\s*Slide Deck Plan$/i, "")
          .trim();
        currentModule = {
          id: makeModuleId(moduleNo),
          moduleNo,
          title: cleanTitle,
          flow: "",
          practicalLabel: "Practical",
          practical: "",
          practicalDone: false,
          videos: [],
        };
        currentWeek.modules.push(currentModule);
        continue;
      }
    }

    // H3 heading: Could be Module 11 under Bonus OR section headers inside Module
    const h3Match = /^###\s+(.+)$/.exec(trimmed);
    if (h3Match) {
      const headingText = unescapeMarkdown(stripOuterBold(h3Match[1]!));
      const modMatch = /^Module\s+(\d+)\s*:\s*(.+)$/i.exec(headingText);
      if (modMatch) {
        inHeaderOverview = false;
        inPracticeEnv = false;
        inTable = false;
        currentVideo = null;
        if (!currentWeek) {
          currentWeek = ensureWeek("Bonus Modules", true);
        }
        const moduleNo = Number.parseInt(modMatch[1]!, 10);
        const cleanTitle = modMatch[2]!
          .replace(/\s*[—–-]\s*Master Video\s*&\s*Slide Deck Plan$/i, "")
          .trim();
        currentModule = {
          id: makeModuleId(moduleNo),
          moduleNo,
          title: cleanTitle,
          flow: "",
          practicalLabel: "Practical",
          practical: "",
          practicalDone: false,
          videos: [],
        };
        currentWeek.modules.push(currentModule);
        continue;
      }
      // Otherwise it's "Module Overview & Video Summary Table" or "Detailed Breakdown..."
      inTable = false;
      continue;
    }

    // H4 heading (inside Bonus Module 11)
    if (/^####\s+/.test(trimmed)) {
      inTable = false;
      continue;
    }

    // Header overview section parsing
    if (inHeaderOverview) {
      const courseFlowMatch = /^\*\*Course Flow:\*\*\s*(.+)$/i.exec(trimmed);
      if (courseFlowMatch) {
        courseFlow = unescapeMarkdown(courseFlowMatch[1]!);
        continue;
      }

      const envMatch = /^\*\*([^*]*Course Practice Environment[^*]*):\*\*\s*(.*)$/i.exec(trimmed);
      if (envMatch) {
        inPracticeEnv = true;
        practiceEnvHeading = unescapeMarkdown(envMatch[1]!);
        practiceEnvIntro = unescapeMarkdown(envMatch[2] ?? "");
        continue;
      }

      if (inPracticeEnv) {
        const bulletMatch = /^[-*]\s+(.+)$/.exec(trimmed);
        if (bulletMatch) {
          const itemId = `env-${pad2(practiceEnvItems.length + 1)}`;
          practiceEnvItems.push({
            id: itemId,
            text: unescapeMarkdown(bulletMatch[1]!),
            done: false,
          });
          continue;
        }
        // Closing note paragraph
        practiceEnvFooter = practiceEnvFooter
          ? `${practiceEnvFooter} ${unescapeMarkdown(trimmed)}`
          : unescapeMarkdown(trimmed);
        continue;
      }
      continue;
    }

    // Inside a Module
    if (!currentModule) continue;

    // Module Flow
    const modFlowMatch = /^\*\*Module Flow:\*\*\s*(.+)$/i.exec(trimmed);
    if (modFlowMatch) {
      currentModule.flow = unescapeMarkdown(modFlowMatch[1]!);
      continue;
    }

    // Practical or Final Project
    const practicalMatch = /^\*\*(Practical|Final Project):\*\*\s*(.+)$/i.exec(trimmed);
    if (practicalMatch) {
      currentVideo = null;
      currentModule.practicalLabel =
        practicalMatch[1]!.toLowerCase() === "final project" ? "Final Project" : "Practical";
      currentModule.practical = unescapeMarkdown(practicalMatch[2]!);
      continue;
    }

    // Summary Table
    if (trimmed.startsWith("|")) {
      if (isTableSeparator(trimmed)) {
        inTable = true;
        continue;
      }
      const cells = splitTableRow(trimmed);
      // Skip header row
      if (cells[0] && /^Video\s*#/i.test(stripOuterBold(cells[0]))) {
        inTable = true;
        continue;
      }
      if (inTable && cells.length >= 2) {
        const videoLabel = stripOuterBold(cells[0] ?? "");
        const numMatch = /(\d+)/.exec(videoLabel);
        const videoNo = numMatch
          ? Number.parseInt(numMatch[1]!, 10)
          : currentModule.videos.length + 1;
        const vidId = makeVideoId(currentModule.moduleNo, videoNo);
        const existing = currentModule.videos.find((v) => v.videoNo === videoNo);
        if (existing) {
          existing.title = stripOuterBold(cells[1] ?? existing.title);
          existing.coreFocus = cells[2] ?? existing.coreFocus;
          existing.keyDeliverable = cells[3] ?? existing.keyDeliverable;
        } else {
          currentModule.videos.push({
            id: vidId,
            videoNo,
            title: stripOuterBold(cells[1] ?? `Video ${pad2(videoNo)}`),
            coreFocus: cells[2] ?? "",
            keyDeliverable: cells[3] ?? "",
            bullets: [],
            status: "todo",
            milestones: { ...EMPTY_MILESTONES },
            notes: "",
          });
        }
        continue;
      }
    }

    // Detailed Breakdown Video Header: **Video 01: Title**
    const videoHeadMatch = /^\*\*Video\s+(\d+)\s*:\s*(.+?)\*\*$/i.exec(trimmed);
    if (videoHeadMatch) {
      const videoNo = Number.parseInt(videoHeadMatch[1]!, 10);
      const vidTitle = unescapeMarkdown(videoHeadMatch[2]!);
      let vid = currentModule.videos.find((v) => v.videoNo === videoNo);
      if (!vid) {
        vid = {
          id: makeVideoId(currentModule.moduleNo, videoNo),
          videoNo,
          title: vidTitle,
          coreFocus: "",
          keyDeliverable: "",
          bullets: [],
          status: "todo",
          milestones: { ...EMPTY_MILESTONES },
          notes: "",
        };
        currentModule.videos.push(vid);
      } else if (!vid.title) {
        vid.title = vidTitle;
      }
      currentVideo = vid;
      continue;
    }

    // Detailed Breakdown Bullet point
    if (currentVideo) {
      const bulletMatch = /^[-*]\s+(.+)$/.exec(trimmed);
      if (bulletMatch) {
        const rawBullet = bulletMatch[1]!.trim();
        const walkthroughMatch = /^\*\*Walkthrough:\*\*\s*(.+)$/i.exec(rawBullet);
        const isWalkthrough = Boolean(walkthroughMatch);
        const bulletText = unescapeMarkdown(walkthroughMatch ? walkthroughMatch[1]! : rawBullet);
        currentVideo.bullets.push({
          id: makeBulletId(currentVideo.id, currentVideo.bullets.length),
          text: bulletText,
          isWalkthrough,
          done: false,
        });
        continue;
      }
    }
  }

  const parsed: CurriculumData = {
    title,
    subtitle,
    courseFlow,
    practiceEnvHeading,
    practiceEnvIntro,
    practiceEnvItems,
    practiceEnvFooter,
    weeks,
  };

  return progress ? applyCurriculumProgress(parsed, progress) : parsed;
}

/**
 * Serializes CurriculumData back to clean, faithful Markdown matching
 * MASTER_CURRICULUM_AND_VIDEO_PLAN.md conventions.
 */
export function serializeCurriculumMarkdown(data: CurriculumData): string {
  const out: string[] = [];

  out.push(`# **${data.title.trim()}**`);
  out.push("");
  if (data.subtitle.trim()) {
    out.push(`## ${data.subtitle.trim()}`);
    out.push("");
  }
  if (data.courseFlow.trim()) {
    out.push(`**Course Flow:** ${data.courseFlow.trim()}`);
    out.push("");
  }
  if (data.practiceEnvHeading.trim() || data.practiceEnvIntro.trim()) {
    const heading = data.practiceEnvHeading.trim() || "Course Practice Environment";
    out.push(`**${heading}:** ${data.practiceEnvIntro.trim()}`);
    out.push("");
  }
  if (data.practiceEnvItems.length > 0) {
    for (const item of data.practiceEnvItems) {
      out.push(`* ${item.text.trim()}`);
    }
    out.push("");
  }
  if (data.practiceEnvFooter.trim()) {
    out.push(data.practiceEnvFooter.trim());
    out.push("");
  }

  for (const week of data.weeks) {
    const weekPrefix = week.isBonus ? "##" : "#";
    const modPrefix = week.isBonus ? "###" : "##";
    const subPrefix = week.isBonus ? "####" : "###";

    out.push(`${weekPrefix} **${week.title.trim()}**`);
    out.push("");

    for (const mod of week.modules) {
      out.push(
        `${modPrefix} **Module ${pad2(mod.moduleNo)}: ${mod.title.trim()} — Master Video & Slide Deck Plan**`,
      );
      out.push("");

      if (mod.flow.trim()) {
        out.push(`**Module Flow:** ${mod.flow.trim()}`);
        out.push("");
      }

      out.push(`${subPrefix} **Module Overview & Video Summary Table**`);
      out.push("");
      out.push("| Video \\# | Topic Title | Core Focus | Key Deliverable |");
      out.push("| :---- | :---- | :---- | :---- |");

      const sortedVideos = [...mod.videos].sort((a, b) => a.videoNo - b.videoNo);
      for (const vid of sortedVideos) {
        const safeTitle = vid.title.replace(/\|/g, "\\|").trim();
        const safeFocus = vid.coreFocus.replace(/\|/g, "\\|").trim();
        const safeDeliverable = vid.keyDeliverable.replace(/\|/g, "\\|").trim();
        out.push(
          `| **Video ${pad2(vid.videoNo)}** | ${safeTitle} | ${safeFocus} | ${safeDeliverable} |`,
        );
      }
      out.push("");

      const firstNo = sortedVideos[0]?.videoNo ?? 1;
      const lastNo = sortedVideos[sortedVideos.length - 1]?.videoNo ?? sortedVideos.length;
      out.push(`${subPrefix} **Detailed Breakdown for Videos ${pad2(firstNo)}–${pad2(lastNo)}**`);
      out.push("");

      for (const vid of sortedVideos) {
        out.push(`**Video ${pad2(vid.videoNo)}: ${vid.title.trim()}**`);
        out.push("");
        for (const bullet of vid.bullets) {
          if (bullet.isWalkthrough) {
            out.push(`* **Walkthrough:** ${bullet.text.trim()}`);
          } else {
            out.push(`* ${bullet.text.trim()}`);
          }
        }
        out.push("");
      }

      if (mod.practical.trim()) {
        out.push(`**${mod.practicalLabel}:** ${mod.practical.trim()}`);
        out.push("");
      }
    }
  }

  return `${out.join("\n").trimEnd()}\n`;
}

/**
 * Extracts only progress/status/notes from CurriculumData so it can be stored
 * separately from the clean markdown file.
 */
export function extractCurriculumProgress(data: CurriculumData): CurriculumProgressState {
  const videos: Record<string, VideoProgressEntry> = {};
  const modulePracticalDone: Record<string, boolean> = {};
  const practiceEnvDone: Record<string, boolean> = {};

  for (const item of data.practiceEnvItems) {
    if (item.done) practiceEnvDone[item.id] = true;
  }

  for (const week of data.weeks) {
    for (const mod of week.modules) {
      if (mod.practicalDone) {
        modulePracticalDone[mod.id] = true;
      }
      for (const vid of mod.videos) {
        const bulletDoneIds = vid.bullets.filter((b) => b.done).map((b) => b.id);
        const hasAnyMilestone =
          vid.milestones.slides ||
          vid.milestones.script ||
          vid.milestones.recorded ||
          vid.milestones.study;
        if (
          vid.status !== "todo" ||
          hasAnyMilestone ||
          vid.notes.trim().length > 0 ||
          bulletDoneIds.length > 0
        ) {
          videos[vid.id] = {
            status: vid.status,
            milestones: { ...vid.milestones },
            notes: vid.notes,
            bulletDoneIds,
          };
        }
      }
    }
  }

  return {
    updatedAt: new Date().toISOString(),
    videos,
    modulePracticalDone,
    practiceEnvDone,
  };
}

/**
 * Merges saved progress state onto a parsed CurriculumData structure.
 */
export function applyCurriculumProgress(
  data: CurriculumData,
  progress: CurriculumProgressState,
): CurriculumData {
  return {
    ...data,
    practiceEnvItems: data.practiceEnvItems.map((item) => ({
      ...item,
      done: Boolean(progress.practiceEnvDone?.[item.id]),
    })),
    weeks: data.weeks.map((week) => ({
      ...week,
      modules: week.modules.map((mod) => ({
        ...mod,
        practicalDone: Boolean(progress.modulePracticalDone?.[mod.id]),
        videos: mod.videos.map((vid) => {
          const entry = progress.videos?.[vid.id];
          if (!entry) return vid;
          const doneSet = new Set(entry.bulletDoneIds ?? []);
          return {
            ...vid,
            status: entry.status ?? "todo",
            milestones: {
              slides: Boolean(entry.milestones?.slides),
              script: Boolean(entry.milestones?.script),
              recorded: Boolean(entry.milestones?.recorded),
              study: Boolean(entry.milestones?.study),
            },
            notes: entry.notes ?? "",
            bullets: vid.bullets.map((b) => ({
              ...b,
              done: doneSet.has(b.id),
            })),
          };
        }),
      })),
    })),
  };
}

export interface CurriculumStats {
  totalWeeks: number;
  totalModules: number;
  completedModules: number;
  totalVideos: number;
  doneVideos: number;
  inProgressVideos: number;
  todoVideos: number;
  practicalsDone: number;
  percentComplete: number;
  slidesDone: number;
  scriptsDone: number;
  recordedDone: number;
  studyDone: number;
}

export function computeCurriculumStats(data: CurriculumData): CurriculumStats {
  let totalModules = 0;
  let completedModules = 0;
  let totalVideos = 0;
  let doneVideos = 0;
  let inProgressVideos = 0;
  let todoVideos = 0;
  let practicalsDone = 0;
  let slidesDone = 0;
  let scriptsDone = 0;
  let recordedDone = 0;
  let studyDone = 0;

  for (const week of data.weeks) {
    for (const mod of week.modules) {
      totalModules += 1;
      if (mod.practicalDone) practicalsDone += 1;
      let modAllDone = mod.videos.length > 0;
      for (const vid of mod.videos) {
        totalVideos += 1;
        if (vid.status === "done") {
          doneVideos += 1;
        } else {
          modAllDone = false;
          if (vid.status === "in-progress") inProgressVideos += 1;
          else todoVideos += 1;
        }
        if (vid.milestones.slides) slidesDone += 1;
        if (vid.milestones.script) scriptsDone += 1;
        if (vid.milestones.recorded) recordedDone += 1;
        if (vid.milestones.study) studyDone += 1;
      }
      if (modAllDone) completedModules += 1;
    }
  }

  return {
    totalWeeks: data.weeks.length,
    totalModules,
    completedModules,
    totalVideos,
    doneVideos,
    inProgressVideos,
    todoVideos,
    practicalsDone,
    percentComplete: totalVideos > 0 ? Math.round((doneVideos / totalVideos) * 100) : 0,
    slidesDone,
    scriptsDone,
    recordedDone,
    studyDone,
  };
}
