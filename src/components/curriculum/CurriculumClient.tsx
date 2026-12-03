"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cloud,
  Download,
  FileCode2,
  FileText,
  FlaskConical,
  HardDrive,
  Layers,
  LayoutList,
  Loader2,
  Map as MapIcon,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  StickyNote,
  Table2,
  Trash2,
  Upload,
  Wrench,
  X,
} from "lucide-react";
import {
  applyCurriculumProgress,
  computeCurriculumStats,
  extractCurriculumProgress,
  pad2,
  parseCurriculumMarkdown,
  serializeCurriculumMarkdown,
  type CurriculumData,
  type CurriculumModule,
  type CurriculumVideo,
  type LinkedDeckResource,
  type VideoMilestones,
  type VideoStatus,
} from "~/lib/curriculum";
import {
  CourseOverviewEditModal,
  ModuleEditModal,
  VideoEditModal,
} from "./EditModals";
import { CurriculumTableView } from "./CurriculumTableView";
import { CurriculumMarkdownEditor } from "./CurriculumMarkdownEditor";
import { useTheme } from "~/components/viewer/ThemeContext";
import { ThemeButton } from "~/components/ui/ThemeButton";

interface CurriculumClientProps {
  initialData: CurriculumData;
  initialRawMarkdown: string;
  initialContentHash: string;
  linkedResources: LinkedDeckResource[];
}

type ViewMode = "tracker" | "table" | "markdown";
type StatusFilter = "all" | VideoStatus;
type SyncState = "idle" | "saving" | "disk" | "browser" | "error";

interface StoredLocalSnapshot {
  version: 1;
  baseContentHash: string;
  savedAt: string;
  markdown: string;
  progress: ReturnType<typeof extractCurriculumProgress>;
}

const STORAGE_KEY = "sqa-master-curriculum-v1";

const MILESTONE_META: Array<{ key: keyof VideoMilestones; label: string; short: string }> = [
  { key: "slides", label: "Slides", short: "Slides" },
  { key: "script", label: "Script", short: "Script" },
  { key: "recorded", label: "Recorded", short: "Rec" },
  { key: "study", label: "Study Pack", short: "Study" },
];

const chipCls = (active: boolean) =>
  `rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
    active
      ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.15)] text-[var(--accent)]"
      : "border-[var(--gray-line)] bg-[var(--bg-card)] text-[var(--cream-muted)] hover:text-[var(--cream)]"
  }`;

export function CurriculumClient({
  initialData,
  initialRawMarkdown,
  initialContentHash,
  linkedResources,
}: CurriculumClientProps) {
  const [data, setData] = useState<CurriculumData>(initialData);
  const [rawMarkdown, setRawMarkdown] = useState<string>(initialRawMarkdown);
  const { isLight } = useTheme();
  const [viewMode, setViewMode] = useState<ViewMode>("tracker");

  // Filters
  const [query, setQuery] = useState("");
  const [activeWeekId, setActiveWeekId] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  // Collapsible UI state
  const [envOpen, setEnvOpen] = useState(false);
  const [collapsedModules, setCollapsedModules] = useState<Record<string, boolean>>({});
  const [expandedVideos, setExpandedVideos] = useState<Record<string, boolean>>({});

  // Sync & Toast feedback
  const [syncState, setSyncState] = useState<SyncState>("idle");
  const [syncMessage, setSyncMessage] = useState<string>("");
  const [toast, setToast] = useState<string | null>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const latestHashRef = useRef<string>(initialContentHash);

  // Modals
  const [editingOverview, setEditingOverview] = useState(false);
  const [videoModal, setVideoModal] = useState<{
    mode: "add" | "edit";
    weekId: string;
    mod: CurriculumModule;
    video?: CurriculumVideo;
  } | null>(null);
  const [moduleModal, setModuleModal] = useState<{
    mode: "add" | "edit";
    weekId: string;
    mod?: CurriculumModule;
  } | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  // Load browser snapshot on mount
  useEffect(() => {
    try {
      const savedRaw = localStorage.getItem(STORAGE_KEY);
      if (savedRaw) {
        const snap = JSON.parse(savedRaw) as StoredLocalSnapshot;
        if (snap?.version === 1 && snap.markdown) {
          if (snap.baseContentHash === initialContentHash) {
            // Same base file — restore any unsynced browser edits + progress
            const hydrated = parseCurriculumMarkdown(snap.markdown, snap.progress);
            setData(hydrated);
            rawMarkdownRef.current = snap.markdown;
            setRawMarkdown(snap.markdown);
            setSyncState("browser");
            setSyncMessage("Restored saved state");
          } else {
            // Server file changed externally — keep fresh server markdown, preserve progress
            const merged = applyCurriculumProgress(initialData, snap.progress);
            setData(merged);
            rawMarkdownRef.current = initialRawMarkdown;
            setRawMarkdown(initialRawMarkdown);
            setSyncState("disk");
            setSyncMessage("Loaded latest file");
          }
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [initialContentHash, initialData, initialRawMarkdown]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, []);

  const rawMarkdownRef = useRef<string>(initialRawMarkdown);

  // Persist changes to localStorage immediately + debounced PUT /api/curriculum to sync local files
  const persistCurriculum = useCallback(
    (
      nextData: CurriculumData,
      options: { contentChanged?: boolean; customMarkdown?: string } = {},
    ) => {
      const contentChanged = Boolean(options.contentChanged || options.customMarkdown);
      const nextMd = contentChanged
        ? (options.customMarkdown ?? serializeCurriculumMarkdown(nextData))
        : rawMarkdownRef.current;
      const nextProgress = extractCurriculumProgress(nextData);
      if (contentChanged) {
        rawMarkdownRef.current = nextMd;
        setRawMarkdown(nextMd);
      }

      try {
        const snapshot: StoredLocalSnapshot = {
          version: 1,
          baseContentHash: latestHashRef.current,
          savedAt: new Date().toISOString(),
          markdown: nextMd,
          progress: nextProgress,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      } catch {
        // Ignore quota errors
      }

      setSyncState("saving");
      setSyncMessage("Saving...");

      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        void (async () => {
          try {
            const payload = contentChanged
              ? { markdown: nextMd, progress: nextProgress }
              : { progress: nextProgress };
            const res = await fetch("/api/curriculum", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            });
            if (!res.ok) {
              setSyncState("browser");
              setSyncMessage("Saved in browser");
              return;
            }
            const json = (await res.json()) as {
              persistedToDisk: boolean;
              contentHash?: string;
            };
            if (json.contentHash) {
              latestHashRef.current = json.contentHash;
              try {
                const updatedSnap: StoredLocalSnapshot = {
                  version: 1,
                  baseContentHash: json.contentHash,
                  savedAt: new Date().toISOString(),
                  markdown: nextMd,
                  progress: nextProgress,
                };
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSnap));
              } catch {}
            }
            if (json.persistedToDisk) {
              setSyncState("disk");
              setSyncMessage(contentChanged ? "Synced to .md file" : "Progress saved");
            } else {
              setSyncState("browser");
              setSyncMessage("Saved in browser");
            }
          } catch {
            setSyncState("browser");
            setSyncMessage("Saved in browser");
          }
        })();
      }, 400);
    },
    [],
  );

  const commitData = useCallback(
    (
      updater: (prev: CurriculumData) => CurriculumData,
      options?: { contentChanged?: boolean; customMarkdown?: string },
    ) => {
      setData((prev) => {
        const next = updater(prev);
        persistCurriculum(next, options);
        return next;
      });
    },
    [persistCurriculum],
  );

  // Map (moduleNo-videoNo) -> LinkedDeckResource
  const linkedMap = useMemo(() => {
    const map = new Map<string, LinkedDeckResource>();
    for (const r of linkedResources) {
      map.set(`${r.module}-${r.videoNo}`, r);
    }
    return map;
  }, [linkedResources]);

  const stats = useMemo(() => computeCurriculumStats(data), [data]);

  // Filtered weeks/modules/videos
  const filteredWeeks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.weeks
      .filter((w) => activeWeekId === "all" || w.id === activeWeekId)
      .map((week) => {
        const filteredModules = week.modules
          .map((mod) => {
            const modMatches =
              q.length > 0 &&
              (mod.title.toLowerCase().includes(q) ||
                mod.flow.toLowerCase().includes(q) ||
                mod.practical.toLowerCase().includes(q) ||
                `m${pad2(mod.moduleNo)}`.includes(q) ||
                `module ${mod.moduleNo}`.includes(q) ||
                `module ${pad2(mod.moduleNo)}`.includes(q));

            const filteredVideos = mod.videos.filter((vid) => {
              if (statusFilter !== "all" && vid.status !== statusFilter) return false;
              if (!q || modMatches) return true;
              return (
                vid.title.toLowerCase().includes(q) ||
                vid.coreFocus.toLowerCase().includes(q) ||
                vid.keyDeliverable.toLowerCase().includes(q) ||
                vid.notes.toLowerCase().includes(q) ||
                `v${pad2(vid.videoNo)}`.includes(q) ||
                `video ${vid.videoNo}`.includes(q) ||
                `video ${pad2(vid.videoNo)}`.includes(q) ||
                vid.bullets.some((b) => b.text.toLowerCase().includes(q))
              );
            });

            return { ...mod, videos: filteredVideos };
          })
          .filter((mod) => mod.videos.length > 0 || (statusFilter === "all" && !q));

        return { ...week, modules: filteredModules };
      })
      .filter((week) => week.modules.length > 0);
  }, [data.weeks, activeWeekId, statusFilter, query]);

  // Video & Module Mutations
  const handleToggleVideoDone = (weekId: string, moduleId: string, videoId: string) => {
    commitData((prev) => ({
      ...prev,
      weeks: prev.weeks.map((w) =>
        w.id !== weekId
          ? w
          : {
              ...w,
              modules: w.modules.map((m) =>
                m.id !== moduleId
                  ? m
                  : {
                      ...m,
                      videos: m.videos.map((v) =>
                        v.id !== videoId
                          ? v
                          : { ...v, status: v.status === "done" ? "todo" : "done" },
                      ),
                    },
              ),
            },
      ),
    }));
  };

  const handleChangeVideoStatus = (
    weekId: string,
    moduleId: string,
    videoId: string,
    status: VideoStatus,
  ) => {
    commitData((prev) => ({
      ...prev,
      weeks: prev.weeks.map((w) =>
        w.id !== weekId
          ? w
          : {
              ...w,
              modules: w.modules.map((m) =>
                m.id !== moduleId
                  ? m
                  : {
                      ...m,
                      videos: m.videos.map((v) => (v.id !== videoId ? v : { ...v, status })),
                    },
              ),
            },
      ),
    }));
  };

  const handleToggleMilestone = (
    weekId: string,
    moduleId: string,
    videoId: string,
    key: keyof VideoMilestones,
  ) => {
    commitData((prev) => ({
      ...prev,
      weeks: prev.weeks.map((w) =>
        w.id !== weekId
          ? w
          : {
              ...w,
              modules: w.modules.map((m) =>
                m.id !== moduleId
                  ? m
                  : {
                      ...m,
                      videos: m.videos.map((v) => {
                        if (v.id !== videoId) return v;
                        const nextMilestones = {
                          ...v.milestones,
                          [key]: !v.milestones[key],
                        };
                        // Auto-bump from todo -> in-progress when starting a milestone
                        const anyOn = Object.values(nextMilestones).some(Boolean);
                        const nextStatus: VideoStatus =
                          v.status === "todo" && anyOn ? "in-progress" : v.status;
                        return { ...v, milestones: nextMilestones, status: nextStatus };
                      }),
                    },
              ),
            },
      ),
    }));
  };

  const handleToggleBullet = (
    weekId: string,
    moduleId: string,
    videoId: string,
    bulletId: string,
  ) => {
    commitData((prev) => ({
      ...prev,
      weeks: prev.weeks.map((w) =>
        w.id !== weekId
          ? w
          : {
              ...w,
              modules: w.modules.map((m) =>
                m.id !== moduleId
                  ? m
                  : {
                      ...m,
                      videos: m.videos.map((v) =>
                        v.id !== videoId
                          ? v
                          : {
                              ...v,
                              bullets: v.bullets.map((b) =>
                                b.id === bulletId ? { ...b, done: !b.done } : b,
                              ),
                            },
                      ),
                    },
              ),
            },
      ),
    }));
  };

  const handleUpdateVideoNotes = (
    weekId: string,
    moduleId: string,
    videoId: string,
    notes: string,
  ) => {
    commitData((prev) => ({
      ...prev,
      weeks: prev.weeks.map((w) =>
        w.id !== weekId
          ? w
          : {
              ...w,
              modules: w.modules.map((m) =>
                m.id !== moduleId
                  ? m
                  : {
                      ...m,
                      videos: m.videos.map((v) => (v.id === videoId ? { ...v, notes } : v)),
                    },
              ),
            },
      ),
    }));
  };

  const handleSaveVideoModal = (video: CurriculumVideo) => {
    if (!videoModal) return;
    const { mode, weekId, mod } = videoModal;
    commitData(
      (prev) => ({
        ...prev,
        weeks: prev.weeks.map((w) =>
          w.id !== weekId
            ? w
            : {
                ...w,
                modules: w.modules.map((m) => {
                  if (m.id !== mod.id) return m;
                  const nextVideos =
                    mode === "add"
                      ? [...m.videos, video]
                      : m.videos.map((v) => (v.id === videoModal.video?.id ? video : v));
                  return {
                    ...m,
                    videos: nextVideos.sort((a, b) => a.videoNo - b.videoNo),
                  };
                }),
              },
        ),
      }),
      { contentChanged: true },
    );
    setVideoModal(null);
    showToast(mode === "add" ? `Added Video ${pad2(video.videoNo)}` : `Updated Video ${pad2(video.videoNo)}`);
  };

  const handleDeleteVideo = (weekId: string, moduleId: string, video: CurriculumVideo) => {
    if (!window.confirm(`Delete "Video ${pad2(video.videoNo)}: ${video.title}"?`)) return;
    commitData(
      (prev) => ({
        ...prev,
        weeks: prev.weeks.map((w) =>
          w.id !== weekId
            ? w
            : {
                ...w,
                modules: w.modules.map((m) =>
                  m.id !== moduleId
                    ? m
                    : { ...m, videos: m.videos.filter((v) => v.id !== video.id) },
                ),
              },
        ),
      }),
      { contentChanged: true },
    );
    showToast(`Deleted Video ${pad2(video.videoNo)}`);
  };

  const handleMoveVideo = (weekId: string, moduleId: string, videoId: string, dir: -1 | 1) => {
    commitData(
      (prev) => ({
        ...prev,
        weeks: prev.weeks.map((w) =>
          w.id !== weekId
            ? w
            : {
                ...w,
                modules: w.modules.map((m) => {
                  if (m.id !== moduleId) return m;
                  const idx = m.videos.findIndex((v) => v.id === videoId);
                  const target = idx + dir;
                  if (idx < 0 || target < 0 || target >= m.videos.length) return m;
                  const next = [...m.videos];
                  const [moved] = next.splice(idx, 1);
                  if (!moved) return m;
                  next.splice(target, 0, moved);
                  // Re-number videoNo sequentially to match new order
                  const renumbered = next.map((v, i) => ({ ...v, videoNo: i + 1 }));
                  return { ...m, videos: renumbered };
                }),
              },
        ),
      }),
      { contentChanged: true },
    );
  };

  const handleMarkAllModuleDone = (weekId: string, moduleId: string, markDone: boolean) => {
    commitData((prev) => ({
      ...prev,
      weeks: prev.weeks.map((w) =>
        w.id !== weekId
          ? w
          : {
              ...w,
              modules: w.modules.map((m) =>
                m.id !== moduleId
                  ? m
                  : {
                      ...m,
                      practicalDone: markDone,
                      videos: m.videos.map((v) => ({
                        ...v,
                        status: markDone ? "done" : "todo",
                      })),
                    },
              ),
            },
      ),
    }));
    showToast(markDone ? "Module marked complete" : "Module reset to To Do");
  };

  const handleTogglePracticalDone = (weekId: string, moduleId: string) => {
    commitData((prev) => ({
      ...prev,
      weeks: prev.weeks.map((w) =>
        w.id !== weekId
          ? w
          : {
              ...w,
              modules: w.modules.map((m) =>
                m.id !== moduleId ? m : { ...m, practicalDone: !m.practicalDone },
              ),
            },
      ),
    }));
  };

  const handleTogglePracticeEnvItem = (itemId: string) => {
    commitData((prev) => ({
      ...prev,
      practiceEnvItems: prev.practiceEnvItems.map((it) =>
        it.id === itemId ? { ...it, done: !it.done } : it,
      ),
    }));
  };

  const handleSaveModuleModal = (targetWeekId: string, mod: CurriculumModule) => {
    if (!moduleModal) return;
    const { mode, weekId: originalWeekId, mod: originalMod } = moduleModal;
    commitData(
      (prev) => {
        if (mode === "add") {
          return {
            ...prev,
            weeks: prev.weeks.map((w) =>
              w.id !== targetWeekId
                ? w
                : {
                    ...w,
                    modules: [...w.modules, mod].sort((a, b) => a.moduleNo - b.moduleNo),
                  },
            ),
          };
        }
        // Edit mode (supports moving across weeks)
        return {
          ...prev,
          weeks: prev.weeks.map((w) => {
            let modules = w.modules;
            if (w.id === originalWeekId && originalWeekId !== targetWeekId) {
              modules = modules.filter((m) => m.id !== originalMod?.id);
            } else if (w.id === originalWeekId && originalWeekId === targetWeekId) {
              modules = modules.map((m) => (m.id === originalMod?.id ? mod : m));
            } else if (w.id === targetWeekId && originalWeekId !== targetWeekId) {
              modules = [...modules, mod];
            }
            return { ...w, modules: modules.sort((a, b) => a.moduleNo - b.moduleNo) };
          }),
        };
      },
      { contentChanged: true },
    );
    setModuleModal(null);
    showToast(mode === "add" ? `Added Module ${pad2(mod.moduleNo)}` : `Updated Module ${pad2(mod.moduleNo)}`);
  };

  const handleDeleteModule = (weekId: string, mod: CurriculumModule) => {
    if (
      !window.confirm(
        `Delete "Module ${pad2(mod.moduleNo)}: ${mod.title}" and all ${mod.videos.length} videos inside it?`,
      )
    ) {
      return;
    }
    commitData(
      (prev) => ({
        ...prev,
        weeks: prev.weeks.map((w) =>
          w.id !== weekId ? w : { ...w, modules: w.modules.filter((m) => m.id !== mod.id) },
        ),
      }),
      { contentChanged: true },
    );
    showToast(`Deleted Module ${pad2(mod.moduleNo)}`);
  };

  const handleSaveOverview = (patch: {
    title: string;
    subtitle: string;
    courseFlow: string;
    practiceEnvHeading: string;
    practiceEnvIntro: string;
    practiceEnvItems: CurriculumData["practiceEnvItems"];
    practiceEnvFooter: string;
  }) => {
    commitData((prev) => ({ ...prev, ...patch }), { contentChanged: true });
    setEditingOverview(false);
    showToast("Updated course overview");
  };

  const handleSyncMilestonesFromBuiltDecks = () => {
    let updatedCount = 0;
    commitData((prev) => ({
      ...prev,
      weeks: prev.weeks.map((w) => ({
        ...w,
        modules: w.modules.map((m) => ({
          ...m,
          videos: m.videos.map((v) => {
            const linked = linkedMap.get(`${m.moduleNo}-${v.videoNo}`);
            if (!linked) return v;
            const nextMilestones: VideoMilestones = {
              slides: true,
              script: v.milestones.script || linked.hasScript,
              recorded: v.milestones.recorded || linked.status === "recorded",
              study: v.milestones.study || linked.hasStudy,
            };
            const changed =
              nextMilestones.slides !== v.milestones.slides ||
              nextMilestones.script !== v.milestones.script ||
              nextMilestones.recorded !== v.milestones.recorded ||
              nextMilestones.study !== v.milestones.study;
            if (changed) updatedCount += 1;
            const nextStatus: VideoStatus =
              v.status === "todo" ? "in-progress" : v.status;
            return { ...v, milestones: nextMilestones, status: nextStatus };
          }),
        })),
      })),
    }));
    showToast(
      updatedCount > 0
        ? `Synced milestones for ${updatedCount} built decks`
        : "All built decks already synced",
    );
  };

  const handleApplyRawMarkdown = (nextMarkdown: string) => {
    const currentProgress = extractCurriculumProgress(data);
    const parsed = parseCurriculumMarkdown(nextMarkdown, currentProgress);
    setData(parsed);
    persistCurriculum(parsed, { contentChanged: true, customMarkdown: nextMarkdown });
    showToast("Applied & synced Markdown changes");
  };

  const handleExportMarkdown = () => {
    const md = serializeCurriculumMarkdown(data);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "MASTER_CURRICULUM_AND_VIDEO_PLAN.md";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported MASTER_CURRICULUM_AND_VIDEO_PLAN.md");
  };

  const handleExportJsonBackup = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      markdown: serializeCurriculumMarkdown(data),
      progress: extractCurriculumProgress(data),
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sqa-master-curriculum-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported JSON backup");
  };

  const handleImportJsonBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as {
          markdown?: string;
          progress?: ReturnType<typeof extractCurriculumProgress>;
        };
        if (!parsed.markdown) throw new Error("Missing markdown field");
        const hydrated = parseCurriculumMarkdown(parsed.markdown, parsed.progress);
        setData(hydrated);
        persistCurriculum(hydrated, { contentChanged: true, customMarkdown: parsed.markdown });
        showToast("Imported curriculum backup");
      } catch {
        showToast("Invalid backup JSON file");
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  };

  const handleReloadFromServer = async () => {
    if (
      !window.confirm(
        "Reload curriculum directly from the server file? Any unsynced browser-only edits will be replaced.",
      )
    ) {
      return;
    }
    try {
      const res = await fetch("/api/curriculum", { cache: "no-store" });
      if (!res.ok) throw new Error("Fetch failed");
      const payload = (await res.json()) as {
        data: CurriculumData;
        rawMarkdown: string;
        contentHash: string;
      };
      latestHashRef.current = payload.contentHash;
      rawMarkdownRef.current = payload.rawMarkdown;
      setData(payload.data);
      setRawMarkdown(payload.rawMarkdown);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
      setSyncState("disk");
      setSyncMessage("Reloaded from file");
      showToast("Reloaded from MASTER_CURRICULUM_AND_VIDEO_PLAN.md");
    } catch {
      showToast("Could not reload from server");
    }
  };

  const allModuleIds = useMemo(
    () => data.weeks.flatMap((w) => w.modules.map((m) => m.id)),
    [data.weeks],
  );
  const nextModuleNo = useMemo(() => {
    const maxNo = data.weeks
      .flatMap((w) => w.modules)
      .reduce((acc, m) => Math.max(acc, m.moduleNo), 0);
    return maxNo + 1;
  }, [data.weeks]);

  const anyModuleCollapsed = allModuleIds.some((id) => collapsedModules[id]);
  const toggleAllModules = () => {
    if (anyModuleCollapsed) {
      setCollapsedModules({});
    } else {
      const next: Record<string, boolean> = {};
      for (const id of allModuleIds) next[id] = true;
      setCollapsedModules(next);
    }
  };

  const envDoneCount = data.practiceEnvItems.filter((it) => it.done).length;

  return (
    <main className="min-h-screen bg-[var(--bg-deep)] text-[var(--cream)] antialiased transition-colors">
      {/* Top Sticky Nav */}
      <nav className="sticky top-0 z-30 border-b border-[var(--gray-line)] bg-[var(--bg-deep)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src={isLight ? "/ph-logo-svg/Main-Dark.svg" : "/ph-logo-svg/Main-White.svg"}
                alt="Programming Hero"
                className="h-7 w-auto"
              />
              <span className="hidden font-mono text-xs text-[var(--cream-muted)] sm:inline">
                Master Curriculum
              </span>
            </Link>
            {syncState !== "idle" && (
              <span
                className={`hidden items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium md:inline-flex ${
                  syncState === "saving"
                    ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                    : syncState === "disk"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-[var(--purple-border)] bg-[var(--purple-bg)] text-[var(--accent)]"
                }`}
              >
                {syncState === "saving" ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : syncState === "disk" ? (
                  <HardDrive className="h-3 w-3" />
                ) : (
                  <Cloud className="h-3 w-3" />
                )}
                {syncMessage}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link href="/" className={`${chipCls(false)} inline-flex items-center gap-1.5`}>
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">All Decks</span>
              <span className="sm:hidden">Decks</span>
            </Link>
            <Link
              href="/study"
              className={`${chipCls(false)} hidden items-center gap-1.5 sm:inline-flex`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Study Hub
            </Link>
            <Link
              href="/practice"
              className={`${chipCls(false)} hidden items-center gap-1.5 md:inline-flex`}
            >
              <FlaskConical className="h-3.5 w-3.5" />
              Practice App
            </Link>
            <ThemeButton />
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-4 pb-20 pt-7 sm:px-6">
        {/* Hero & Progress Overview */}
        <header className="mb-6 rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--purple-border)] bg-[var(--purple-bg)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                <MapIcon className="h-3.5 w-3.5" />
                {data.subtitle || "Master Curriculum & Video Plan"}
              </div>
              <h1 className="font-display mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {data.title}
              </h1>
              {data.courseFlow && (
                <p className="mt-2 text-xs leading-relaxed text-[var(--cream-muted)] sm:text-sm">
                  <span className="font-mono font-semibold text-[var(--accent)]">Course Flow: </span>
                  {data.courseFlow}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSyncMilestonesFromBuiltDecks}
                title="Auto-check Slides, Script & Study milestones for videos already built in this repo"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--purple-border)] bg-[var(--purple-bg)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Sync Built Decks ({linkedResources.length})
              </button>
              <button
                type="button"
                onClick={() => setEditingOverview(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--cream-muted)] hover:border-[var(--accent)] hover:text-[var(--cream)]"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit Overview
              </button>
            </div>
          </div>

          {/* Progress Bar + KPIs */}
          <div className="mt-5">
            <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
              <span className="font-semibold text-[var(--cream)]">
                Overall Video Completion: {stats.doneVideos} / {stats.totalVideos} videos
              </span>
              <span className="font-bold text-[var(--accent)]">{stats.percentComplete}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-deep)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-emerald-400 transition-all duration-300"
                style={{ width: `${stats.percentComplete}%` }}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              <div className="rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/70 px-3 py-2.5">
                <div className="font-mono text-[10px] uppercase text-[var(--cream-dim)]">Done</div>
                <div className="mt-0.5 font-mono text-lg font-bold text-emerald-400">
                  {stats.doneVideos}
                  <span className="text-xs font-normal text-[var(--cream-dim)]">/{stats.totalVideos}</span>
                </div>
              </div>
              <div className="rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/70 px-3 py-2.5">
                <div className="font-mono text-[10px] uppercase text-[var(--cream-dim)]">In Progress</div>
                <div className="mt-0.5 font-mono text-lg font-bold text-amber-400">
                  {stats.inProgressVideos}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/70 px-3 py-2.5">
                <div className="font-mono text-[10px] uppercase text-[var(--cream-dim)]">Modules</div>
                <div className="mt-0.5 font-mono text-lg font-bold text-[var(--accent)]">
                  {stats.completedModules}
                  <span className="text-xs font-normal text-[var(--cream-dim)]">/{stats.totalModules}</span>
                </div>
              </div>
              <div className="rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/70 px-3 py-2.5">
                <div className="font-mono text-[10px] uppercase text-[var(--cream-dim)]">Slides Ready</div>
                <div className="mt-0.5 font-mono text-lg font-bold text-[var(--cream)]">
                  {stats.slidesDone}
                  <span className="text-xs font-normal text-[var(--cream-dim)]">/{stats.totalVideos}</span>
                </div>
              </div>
              <div className="rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/70 px-3 py-2.5">
                <div className="font-mono text-[10px] uppercase text-[var(--cream-dim)]">Recorded</div>
                <div className="mt-0.5 font-mono text-lg font-bold text-cyan-400">
                  {stats.recordedDone}
                  <span className="text-xs font-normal text-[var(--cream-dim)]">/{stats.totalVideos}</span>
                </div>
              </div>
              <div className="rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/70 px-3 py-2.5">
                <div className="font-mono text-[10px] uppercase text-[var(--cream-dim)]">Practicals</div>
                <div className="mt-0.5 font-mono text-lg font-bold text-[var(--cream)]">
                  {stats.practicalsDone}
                  <span className="text-xs font-normal text-[var(--cream-dim)]">/{stats.totalModules}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Collapsible Practice Environment Checklist */}
          <div className="mt-4 rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/50">
            <button
              type="button"
              onClick={() => setEnvOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--cream)]">
                <Wrench className="h-3.5 w-3.5 text-[var(--accent)]" />
                {data.practiceEnvHeading || "Course Practice Environment"}
                <span className="rounded-full bg-[var(--bg-card)] px-2 py-0.5 text-[10px] text-[var(--cream-muted)]">
                  {envDoneCount}/{data.practiceEnvItems.length} ready
                </span>
              </span>
              {envOpen ? (
                <ChevronDown className="h-4 w-4 text-[var(--cream-dim)]" />
              ) : (
                <ChevronRight className="h-4 w-4 text-[var(--cream-dim)]" />
              )}
            </button>
            {envOpen && (
              <div className="border-t border-[var(--gray-line)] px-4 py-3 text-sm">
                {data.practiceEnvIntro && (
                  <p className="mb-2.5 text-xs leading-relaxed text-[var(--cream-muted)]">
                    {data.practiceEnvIntro}
                  </p>
                )}
                <ul className="space-y-1.5">
                  {data.practiceEnvItems.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleTogglePracticeEnvItem(item.id)}
                        className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1 text-left transition-colors hover:bg-[var(--bg-card)]"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            item.done
                              ? "border-emerald-500 bg-emerald-500 text-slate-950"
                              : "border-[var(--cream-dim)]/50 bg-[var(--bg-deep)]"
                          }`}
                        >
                          {item.done && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        <span
                          className={`text-xs leading-relaxed ${
                            item.done
                              ? "text-[var(--cream-dim)] line-through"
                              : "text-[var(--cream)]"
                          }`}
                        >
                          {item.text}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                {data.practiceEnvFooter && (
                  <p className="mt-3 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)]/60 px-3 py-2 text-xs text-[var(--cream-muted)]">
                    {data.practiceEnvFooter}
                  </p>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Controls Toolbar */}
        <div className="mb-6 space-y-3">
          {/* Row 1: View Mode + Search + Primary Actions */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="inline-flex shrink-0 rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-1">
              {(
                [
                  ["tracker", "Tracker", LayoutList],
                  ["table", "Table", Table2],
                  ["markdown", "Raw .md", FileCode2],
                ] as const
              ).map(([mode, label, Icon]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    viewMode === mode
                      ? "bg-[var(--accent)] text-[var(--accent-contrast-text)]"
                      : "text-[var(--cream-muted)] hover:text-[var(--cream)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>

            {viewMode !== "markdown" && (
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--cream-dim)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search modules, videos, topics, deliverables, walkthroughs, or notes..."
                  aria-label="Search curriculum"
                  className="w-full rounded-xl border border-[var(--gray-line)] bg-[var(--bg-card)] py-2 pl-10 pr-9 text-sm text-[var(--cream)] placeholder-[var(--cream-dim)] focus:border-[var(--accent)] focus:outline-none"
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
            )}

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setModuleModal({
                    mode: "add",
                    weekId: data.weeks[0]?.id ?? "week-1",
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-3 py-2 font-mono text-xs font-semibold text-[var(--accent-contrast-text)] hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" /> Module
              </button>
              <button
                type="button"
                onClick={handleExportMarkdown}
                title="Download MASTER_CURRICULUM_AND_VIDEO_PLAN.md"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-2.5 py-2 font-mono text-xs text-[var(--cream-muted)] hover:text-[var(--cream)]"
              >
                <Download className="h-3.5 w-3.5" /> .md
              </button>
              <button
                type="button"
                onClick={handleExportJsonBackup}
                title="Export JSON backup (includes progress & notes)"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-2.5 py-2 font-mono text-xs text-[var(--cream-muted)] hover:text-[var(--cream)]"
              >
                <Download className="h-3.5 w-3.5" /> JSON
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Import JSON backup"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-2.5 py-2 font-mono text-xs text-[var(--cream-muted)] hover:text-[var(--cream)]"
              >
                <Upload className="h-3.5 w-3.5" /> Import
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportJsonBackup}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => void handleReloadFromServer()}
                title="Reload directly from MASTER_CURRICULUM_AND_VIDEO_PLAN.md on server"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-2.5 py-2 font-mono text-xs text-[var(--cream-muted)] hover:text-[var(--cream)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Row 2: Week & Status Filters (Tracker + Table views) */}
          {viewMode !== "markdown" && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveWeekId("all")}
                className={chipCls(activeWeekId === "all")}
              >
                All Weeks
              </button>
              {data.weeks.map((week, idx) => {
                const shortLabel = week.isBonus
                  ? "Bonus"
                  : /^Week\s+\d+/i.exec(week.title)?.[0] ?? `Sec ${idx + 1}`;
                return (
                  <button
                    key={week.id}
                    type="button"
                    onClick={() => setActiveWeekId(week.id)}
                    className={chipCls(activeWeekId === week.id)}
                  >
                    {shortLabel}
                  </button>
                );
              })}

              <span className="mx-1 hidden h-5 w-px bg-[var(--gray-line)] sm:inline-block" />

              {(
                [
                  ["all", "All Status"],
                  ["todo", `To Do (${stats.todoVideos})`],
                  ["in-progress", `In Progress (${stats.inProgressVideos})`],
                  ["done", `Done (${stats.doneVideos})`],
                ] as const
              ).map(([st, label]) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={chipCls(statusFilter === st)}
                >
                  {label}
                </button>
              ))}

              {viewMode === "tracker" && (
                <button
                  type="button"
                  onClick={toggleAllModules}
                  className="ml-auto inline-flex items-center gap-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-xs text-[var(--cream-muted)] hover:text-[var(--cream)]"
                >
                  <Layers className="h-3.5 w-3.5" />
                  {anyModuleCollapsed ? "Expand All" : "Collapse All"}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Main Content Area */}
        {viewMode === "markdown" ? (
          <CurriculumMarkdownEditor
            markdown={rawMarkdown}
            onApplyMarkdown={handleApplyRawMarkdown}
          />
        ) : filteredWeeks.length === 0 ? (
          <div className="rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-12 text-center">
            <p className="font-display text-lg font-bold">No matching curriculum items</p>
            <p className="mt-1 text-sm text-[var(--cream-muted)]">
              Try a different keyword, week, or status filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveWeekId("all");
                setStatusFilter("all");
              }}
              className={`${chipCls(true)} mt-4`}
            >
              Reset all filters
            </button>
          </div>
        ) : viewMode === "table" ? (
          <CurriculumTableView
            weeks={filteredWeeks}
            linkedMap={linkedMap}
            onToggleDone={handleToggleVideoDone}
            onChangeStatus={handleChangeVideoStatus}
            onToggleMilestone={handleToggleMilestone}
            onEditVideo={(weekId, mod, video) =>
              setVideoModal({ mode: "edit", weekId, mod, video })
            }
          />
        ) : (
          /* Interactive Tracker View */
          <div className="space-y-8">
            {filteredWeeks.map((week) => (
              <section key={week.id} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gray-line)] pb-2">
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-display text-xl font-extrabold tracking-tight text-[var(--cream)]">
                      {week.title}
                    </h2>
                    {week.isBonus && (
                      <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-amber-300">
                        Optional Bonus
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-[var(--cream-dim)]">
                    {week.modules.length} module{week.modules.length === 1 ? "" : "s"} ·{" "}
                    {week.modules.reduce((acc, m) => acc + m.videos.length, 0)} videos
                  </span>
                </div>

                {week.modules.map((mod) => {
                  const isCollapsed = Boolean(collapsedModules[mod.id]);
                  const modDoneCount = mod.videos.filter((v) => v.status === "done").length;
                  const modAllDone = mod.videos.length > 0 && modDoneCount === mod.videos.length;
                  const modPct =
                    mod.videos.length > 0
                      ? Math.round((modDoneCount / mod.videos.length) * 100)
                      : 0;

                  return (
                    <article
                      key={mod.id}
                      className="overflow-hidden rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] transition-colors"
                    >
                      {/* Module Header */}
                      <div className="border-b border-[var(--gray-line)] bg-[var(--bg-deep)]/45 p-4 sm:px-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setCollapsedModules((prev) => ({
                                ...prev,
                                [mod.id]: !prev[mod.id],
                              }))
                            }
                            className="flex flex-1 items-start gap-2.5 text-left"
                          >
                            <span className="mt-1 text-[var(--cream-dim)]">
                              {isCollapsed ? (
                                <ChevronRight className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              )}
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-md bg-[rgba(var(--accent-rgb),0.15)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--accent)]">
                                  Module {pad2(mod.moduleNo)}
                                </span>
                                {modAllDone && (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                                    <CheckCircle2 className="h-3 w-3" /> Completed
                                  </span>
                                )}
                                <span className="font-mono text-xs text-[var(--cream-muted)]">
                                  {modDoneCount}/{mod.videos.length} done ({modPct}%)
                                </span>
                              </div>
                              <h3 className="font-display mt-1.5 text-lg font-bold text-[var(--cream)]">
                                {mod.title}
                              </h3>
                              {mod.flow && (
                                <p className="mt-1 text-xs leading-relaxed text-[var(--cream-muted)]">
                                  <span className="font-mono text-[var(--cream-dim)]">Flow: </span>
                                  {mod.flow}
                                </p>
                              )}
                            </div>
                          </button>

                          {/* Module Actions */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                handleMarkAllModuleDone(week.id, mod.id, !modAllDone)
                              }
                              title={modAllDone ? "Reset module videos to To Do" : "Mark all videos in module Done"}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                                modAllDone
                                  ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                                  : "border-[var(--gray-line)] bg-[var(--bg-card)] text-[var(--cream-muted)] hover:border-emerald-500/50 hover:text-emerald-300"
                              }`}
                            >
                              <CheckCheck className="h-3.5 w-3.5" />
                              {modAllDone ? "All Done" : "Mark All Done"}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setVideoModal({ mode: "add", weekId: week.id, mod })
                              }
                              className="inline-flex items-center gap-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--cream)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              <Plus className="h-3.5 w-3.5" /> Video
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setModuleModal({ mode: "edit", weekId: week.id, mod })
                              }
                              title="Edit module details"
                              className="rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] p-1.5 text-[var(--cream-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteModule(week.id, mod)}
                              title="Delete module"
                              className="rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] p-1.5 text-[var(--cream-dim)] hover:border-red-500/40 hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Module Progress Bar */}
                        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-deep)]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-emerald-400 transition-all duration-300"
                            style={{ width: `${modPct}%` }}
                          />
                        </div>
                      </div>

                      {/* Videos List */}
                      {!isCollapsed && (
                        <div className="divide-y divide-[var(--gray-line)]">
                          {mod.videos.map((vid, vidIdx) => {
                            const isDone = vid.status === "done";
                            const isExpanded = Boolean(expandedVideos[vid.id]);
                            const linked = linkedMap.get(`${mod.moduleNo}-${vid.videoNo}`);
                            const bulletsDone = vid.bullets.filter((b) => b.done).length;

                            return (
                              <div
                                key={vid.id}
                                className={`p-4 transition-colors sm:px-5 ${
                                  isDone ? "bg-emerald-500/[0.03]" : ""
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  {/* Done Checkbox */}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleToggleVideoDone(week.id, mod.id, vid.id)
                                    }
                                    aria-label={
                                      isDone
                                        ? `Mark Video ${pad2(vid.videoNo)} as not done`
                                        : `Mark Video ${pad2(vid.videoNo)} as done`
                                    }
                                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all ${
                                      isDone
                                        ? "border-emerald-500 bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/20"
                                        : "border-[var(--cream-dim)]/50 bg-[var(--bg-deep)] hover:border-[var(--accent)]"
                                    }`}
                                  >
                                    {isDone && <Check className="h-4 w-4 stroke-[3]" />}
                                  </button>

                                  {/* Main Video Body */}
                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="font-mono text-xs font-bold text-[var(--accent)]">
                                        M{pad2(mod.moduleNo)} · V{pad2(vid.videoNo)}
                                      </span>

                                      {/* Status Selector */}
                                      <select
                                        value={vid.status}
                                        onChange={(e) =>
                                          handleChangeVideoStatus(
                                            week.id,
                                            mod.id,
                                            vid.id,
                                            e.target.value as VideoStatus,
                                          )
                                        }
                                        aria-label={`Status for Video ${pad2(vid.videoNo)}`}
                                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold focus:outline-none ${
                                          vid.status === "done"
                                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                                            : vid.status === "in-progress"
                                              ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                                              : "border-[var(--gray-line)] bg-[var(--bg-deep)] text-[var(--cream-muted)]"
                                        }`}
                                      >
                                        <option value="todo">To Do</option>
                                        <option value="in-progress">In Progress</option>
                                        <option value="done">Done</option>
                                      </select>

                                      {/* Deliverable Pill */}
                                      {vid.keyDeliverable && (
                                        <span className="rounded-md border border-[var(--gray-line)] bg-[var(--bg-deep)] px-2 py-0.5 font-mono text-[10px] text-[var(--cream-muted)]">
                                          Deliverable: {vid.keyDeliverable}
                                        </span>
                                      )}

                                      {vid.notes.trim().length > 0 && (
                                        <span
                                          title="Has personal notes"
                                          className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300"
                                        >
                                          <StickyNote className="h-3 w-3" /> Note
                                        </span>
                                      )}
                                    </div>

                                    {/* Title & Core Focus */}
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedVideos((prev) => ({
                                          ...prev,
                                          [vid.id]: !prev[vid.id],
                                        }))
                                      }
                                      className="mt-1 block w-full text-left"
                                    >
                                      <h4
                                        className={`font-display text-base font-bold leading-snug transition-colors hover:text-[var(--accent)] ${
                                          isDone
                                            ? "text-[var(--cream-muted)] line-through"
                                            : "text-[var(--cream)]"
                                        }`}
                                      >
                                        {vid.title}
                                      </h4>
                                      {vid.coreFocus && (
                                        <p className="mt-0.5 text-xs text-[var(--cream-muted)]">
                                          {vid.coreFocus}
                                        </p>
                                      )}
                                    </button>

                                    {/* Milestones + Site Links Row */}
                                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                                      {MILESTONE_META.map((m) => (
                                        <button
                                          key={m.key}
                                          type="button"
                                          onClick={() =>
                                            handleToggleMilestone(week.id, mod.id, vid.id, m.key)
                                          }
                                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                                            vid.milestones[m.key]
                                              ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-300"
                                              : "border-[var(--gray-line)] bg-[var(--bg-deep)]/80 text-[var(--cream-dim)] hover:text-[var(--cream)]"
                                          }`}
                                        >
                                          {vid.milestones[m.key] ? "✓" : "○"} {m.short}
                                        </button>
                                      ))}

                                      {linked && (
                                        <>
                                          <span className="mx-0.5 h-3.5 w-px bg-[var(--gray-line)]" />
                                          <Link
                                            href={`/deck/${linked.slug}`}
                                            className="inline-flex items-center gap-1 rounded-md bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-contrast-text)] hover:opacity-90"
                                          >
                                            Deck <ArrowUpRight className="h-3 w-3" />
                                          </Link>
                                          {linked.hasScript && (
                                            <Link
                                              href={`/script/${linked.slug}`}
                                              className="inline-flex items-center gap-1 rounded-md border border-[var(--gray-line)] bg-[var(--bg-deep)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--cream)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                            >
                                              <FileText className="h-3 w-3" /> Script
                                            </Link>
                                          )}
                                          {linked.hasStudy && (
                                            <Link
                                              href={`/study/${linked.slug}`}
                                              className="inline-flex items-center gap-1 rounded-md border border-[var(--purple-border)] bg-[var(--purple-bg)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)] hover:border-[var(--accent)]"
                                            >
                                              <BookOpen className="h-3 w-3" /> Study
                                            </Link>
                                          )}
                                        </>
                                      )}

                                      <button
                                        type="button"
                                        onClick={() =>
                                          setExpandedVideos((prev) => ({
                                            ...prev,
                                            [vid.id]: !prev[vid.id],
                                          }))
                                        }
                                        className="ml-auto inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] text-[var(--cream-muted)] hover:text-[var(--accent)]"
                                      >
                                        {isExpanded ? "Hide details" : "Breakdown"}
                                        <span className="text-[10px] text-[var(--cream-dim)]">
                                          ({bulletsDone}/{vid.bullets.length})
                                        </span>
                                        {isExpanded ? (
                                          <ChevronDown className="h-3.5 w-3.5" />
                                        ) : (
                                          <ChevronRight className="h-3.5 w-3.5" />
                                        )}
                                      </button>
                                    </div>

                                    {/* Expanded Detailed Breakdown + Notes */}
                                    {isExpanded && (
                                      <div className="mt-3 space-y-3 rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/65 p-3.5">
                                        {vid.bullets.length > 0 && (
                                          <ul className="space-y-1.5">
                                            {vid.bullets.map((bullet) => (
                                              <li key={bullet.id}>
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    handleToggleBullet(
                                                      week.id,
                                                      mod.id,
                                                      vid.id,
                                                      bullet.id,
                                                    )
                                                  }
                                                  className={`flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-[var(--bg-card)] ${
                                                    bullet.isWalkthrough
                                                      ? "border border-[var(--purple-border)] bg-[var(--purple-bg)]/50"
                                                      : ""
                                                  }`}
                                                >
                                                  <span
                                                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                                      bullet.done
                                                        ? "border-emerald-500 bg-emerald-500 text-slate-950"
                                                        : "border-[var(--cream-dim)]/50 bg-[var(--bg-deep)]"
                                                    }`}
                                                  >
                                                    {bullet.done && (
                                                      <Check className="h-3 w-3 stroke-[3]" />
                                                    )}
                                                  </span>
                                                  <span
                                                    className={`text-xs leading-relaxed ${
                                                      bullet.done
                                                        ? "text-[var(--cream-dim)] line-through"
                                                        : "text-[var(--cream)]"
                                                    }`}
                                                  >
                                                    {bullet.isWalkthrough && (
                                                      <span className="mr-1.5 inline-flex items-center gap-0.5 rounded bg-[rgba(var(--accent-rgb),0.2)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                                                        <Sparkles className="h-2.5 w-2.5" />
                                                        Walkthrough
                                                      </span>
                                                    )}
                                                    {bullet.text}
                                                  </span>
                                                </button>
                                              </li>
                                            ))}
                                          </ul>
                                        )}

                                        {/* Inline Notes */}
                                        <div>
                                          <label className="mb-1 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--cream-dim)]">
                                            <StickyNote className="h-3 w-3" />
                                            Personal Production Notes
                                          </label>
                                          <textarea
                                            rows={2}
                                            value={vid.notes}
                                            onChange={(e) =>
                                              handleUpdateVideoNotes(
                                                week.id,
                                                mod.id,
                                                vid.id,
                                                e.target.value,
                                              )
                                            }
                                            placeholder="Add recording reminders, timing notes, or links..."
                                            className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-3 py-2 text-xs text-[var(--cream)] placeholder-[var(--cream-dim)] focus:border-[var(--accent)] focus:outline-none"
                                          />
                                        </div>
                                      </div>
                                    )}
                                  </div>

                                  {/* Row Actions */}
                                  <div className="flex shrink-0 items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleMoveVideo(week.id, mod.id, vid.id, -1)
                                      }
                                      disabled={vidIdx === 0}
                                      title="Move up"
                                      className="hidden rounded-md border border-[var(--gray-line)] p-1 text-[var(--cream-dim)] hover:text-[var(--cream)] disabled:opacity-25 sm:inline-flex"
                                    >
                                      <ArrowUp className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleMoveVideo(week.id, mod.id, vid.id, 1)
                                      }
                                      disabled={vidIdx === mod.videos.length - 1}
                                      title="Move down"
                                      className="hidden rounded-md border border-[var(--gray-line)] p-1 text-[var(--cream-dim)] hover:text-[var(--cream)] disabled:opacity-25 sm:inline-flex"
                                    >
                                      <ArrowDown className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setVideoModal({
                                          mode: "edit",
                                          weekId: week.id,
                                          mod,
                                          video: vid,
                                        })
                                      }
                                      title="Edit video"
                                      className="rounded-md border border-[var(--gray-line)] p-1.5 text-[var(--cream-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                    >
                                      <Pencil className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteVideo(week.id, mod.id, vid)}
                                      title="Delete video"
                                      className="rounded-md border border-[var(--gray-line)] p-1.5 text-[var(--cream-dim)] hover:border-red-500/40 hover:text-red-400"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}

                          {/* Module Practical / Final Project Footer */}
                          {mod.practical && (
                            <div className="bg-[var(--bg-deep)]/40 px-4 py-3 sm:px-5">
                              <button
                                type="button"
                                onClick={() => handleTogglePracticalDone(week.id, mod.id)}
                                className="flex w-full items-start gap-2.5 text-left"
                              >
                                <span
                                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                    mod.practicalDone
                                      ? "border-emerald-500 bg-emerald-500 text-slate-950"
                                      : "border-[var(--accent)]/60 bg-[var(--bg-deep)]"
                                  }`}
                                >
                                  {mod.practicalDone && (
                                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                                  )}
                                </span>
                                <span className="text-xs leading-relaxed">
                                  <span className="mr-1.5 rounded bg-[rgba(var(--accent-rgb),0.15)] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--accent)]">
                                    {mod.practicalLabel}
                                  </span>
                                  <span
                                    className={
                                      mod.practicalDone
                                        ? "text-[var(--cream-dim)] line-through"
                                        : "text-[var(--cream)]"
                                    }
                                  >
                                    {mod.practical}
                                  </span>
                                </span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </section>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modals */}
      {videoModal && (
        <VideoEditModal
          mode={videoModal.mode}
          moduleNo={videoModal.mod.moduleNo}
          initialVideo={videoModal.video}
          nextVideoNo={
            videoModal.mod.videos.reduce((acc, v) => Math.max(acc, v.videoNo), 0) + 1
          }
          onClose={() => setVideoModal(null)}
          onSave={handleSaveVideoModal}
        />
      )}

      {moduleModal && (
        <ModuleEditModal
          mode={moduleModal.mode}
          weeks={data.weeks.map((w) => ({ id: w.id, title: w.title }))}
          initialWeekId={moduleModal.weekId}
          initialModule={moduleModal.mod}
          nextModuleNo={nextModuleNo}
          onClose={() => setModuleModal(null)}
          onSave={handleSaveModuleModal}
        />
      )}

      {editingOverview && (
        <CourseOverviewEditModal
          data={data}
          onClose={() => setEditingOverview(false)}
          onSave={handleSaveOverview}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-[var(--accent)] bg-[var(--bg-card)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--cream)] shadow-2xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}
    </main>
  );
}
