"use client";

import React, { useState } from "react";
import { Plus, Sparkles, Trash2, X, ArrowUp, ArrowDown } from "lucide-react";
import {
  EMPTY_MILESTONES,
  pad2,
  type CurriculumBullet,
  type CurriculumData,
  type CurriculumModule,
  type CurriculumVideo,
  type PracticeEnvItem,
  type VideoStatus,
} from "~/lib/curriculum";

interface VideoModalProps {
  mode: "edit" | "add";
  moduleNo: number;
  initialVideo?: CurriculumVideo;
  nextVideoNo: number;
  onClose: () => void;
  onSave: (video: CurriculumVideo) => void;
}

export function VideoEditModal({
  mode,
  moduleNo,
  initialVideo,
  nextVideoNo,
  onClose,
  onSave,
}: VideoModalProps) {
  const baseId = initialVideo?.id ?? `m${pad2(moduleNo)}-v${pad2(nextVideoNo)}`;
  const [videoNo, setVideoNo] = useState(initialVideo?.videoNo ?? nextVideoNo);
  const [title, setTitle] = useState(initialVideo?.title ?? "");
  const [coreFocus, setCoreFocus] = useState(initialVideo?.coreFocus ?? "");
  const [keyDeliverable, setKeyDeliverable] = useState(initialVideo?.keyDeliverable ?? "");
  const [status, setStatus] = useState<VideoStatus>(initialVideo?.status ?? "todo");
  const [milestones, setMilestones] = useState(
    initialVideo?.milestones ?? { ...EMPTY_MILESTONES },
  );
  const [notes, setNotes] = useState(initialVideo?.notes ?? "");
  const [bullets, setBullets] = useState<CurriculumBullet[]>(
    initialVideo?.bullets?.length
      ? initialVideo.bullets.map((b) => ({ ...b }))
      : [
          {
            id: `${baseId}-b01`,
            text: "",
            isWalkthrough: false,
            done: false,
          },
        ],
  );

  const addBullet = (isWalkthrough = false) => {
    setBullets((prev) => [
      ...prev,
      {
        id: `${baseId}-b${pad2(prev.length + 1)}-${Date.now().toString(36)}`,
        text: "",
        isWalkthrough,
        done: false,
      },
    ]);
  };

  const updateBullet = (index: number, patch: Partial<CurriculumBullet>) => {
    setBullets((prev) => prev.map((b, i) => (i === index ? { ...b, ...patch } : b)));
  };

  const removeBullet = (index: number) => {
    setBullets((prev) => prev.filter((_, i) => i !== index));
  };

  const moveBullet = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= bullets.length) return;
    setBullets((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      if (item) next.splice(target, 0, item);
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const finalId = initialVideo?.id ?? `m${pad2(moduleNo)}-v${pad2(videoNo)}`;
    const cleanedBullets = bullets
      .map((b, idx) => ({
        ...b,
        id: b.id || `${finalId}-b${pad2(idx + 1)}`,
        text: b.text.trim(),
      }))
      .filter((b) => b.text.length > 0);

    onSave({
      id: finalId,
      videoNo: Math.max(1, Number(videoNo) || 1),
      title: title.trim(),
      coreFocus: coreFocus.trim(),
      keyDeliverable: keyDeliverable.trim(),
      status,
      milestones,
      notes,
      bullets: cleanedBullets,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={mode === "add" ? "Add Video" : "Edit Video"}
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--gray-line)] px-5 py-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              Module {pad2(moduleNo)}
            </span>
            <h2 className="font-display text-lg font-bold text-[var(--cream)]">
              {mode === "add" ? "Add New Video" : `Edit Video ${pad2(videoNo)}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--gray-line)] text-[var(--cream-muted)] hover:text-[var(--cream)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto p-5 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Video #
              </label>
              <input
                type="number"
                min={1}
                value={videoNo}
                onChange={(e) => setVideoNo(Number(e.target.value))}
                className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 font-mono text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Topic Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. API & REST Basics"
                className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] placeholder-[var(--cream-dim)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Core Focus
              </label>
              <input
                type="text"
                value={coreFocus}
                onChange={(e) => setCoreFocus(e.target.value)}
                placeholder="Comma-separated core focus areas"
                className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] placeholder-[var(--cream-dim)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Key Deliverable
              </label>
              <input
                type="text"
                value={keyDeliverable}
                onChange={(e) => setKeyDeliverable(e.target.value)}
                placeholder="e.g. API Basics Cheat Sheet"
                className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] placeholder-[var(--cream-dim)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          </div>

          {/* Status & Milestones */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/60 p-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Status
              </label>
              <div className="flex gap-1.5">
                {(["todo", "in-progress", "done"] as VideoStatus[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatus(s)}
                    className={`flex-1 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                      status === s
                        ? s === "done"
                          ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                          : s === "in-progress"
                            ? "border-amber-500/60 bg-amber-500/15 text-amber-300"
                            : "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.15)] text-[var(--accent)]"
                        : "border-[var(--gray-line)] bg-[var(--bg-card)] text-[var(--cream-muted)]"
                    }`}
                  >
                    {s === "todo" ? "To Do" : s === "in-progress" ? "In Progress" : "Done"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Production Milestones
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ["slides", "Slides"],
                    ["script", "Script"],
                    ["recorded", "Recorded"],
                    ["study", "Study"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() =>
                      setMilestones((prev) => ({ ...prev, [key]: !prev[key] }))
                    }
                    className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                      milestones[key]
                        ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                        : "border-[var(--gray-line)] bg-[var(--bg-card)] text-[var(--cream-muted)]"
                    }`}
                  >
                    {milestones[key] ? "✓ " : ""}
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Breakdown Bullets */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Detailed Breakdown & Walkthrough ({bullets.length})
              </label>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => addBullet(false)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-2.5 py-1 font-mono text-[11px] text-[var(--cream)] hover:border-[var(--accent)]"
                >
                  <Plus className="h-3 w-3" /> Topic Bullet
                </button>
                <button
                  type="button"
                  onClick={() => addBullet(true)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--purple-border)] bg-[var(--purple-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent)] hover:border-[var(--accent)]"
                >
                  <Sparkles className="h-3 w-3" /> Walkthrough
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {bullets.map((b, idx) => (
                <div key={b.id} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateBullet(idx, { isWalkthrough: !b.isWalkthrough })}
                    title="Toggle Walkthrough badge"
                    className={`shrink-0 rounded-md border px-2 py-1.5 font-mono text-[10px] font-semibold uppercase ${
                      b.isWalkthrough
                        ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.18)] text-[var(--accent)]"
                        : "border-[var(--gray-line)] bg-[var(--bg-deep)] text-[var(--cream-dim)]"
                    }`}
                  >
                    {b.isWalkthrough ? "WT" : "•"}
                  </button>
                  <input
                    type="text"
                    value={b.text}
                    onChange={(e) => updateBullet(idx, { text: e.target.value })}
                    placeholder={
                      b.isWalkthrough ? "Walkthrough activity..." : "Talking point or sub-topic..."
                    }
                    className="flex-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-1.5 text-sm text-[var(--cream)] placeholder-[var(--cream-dim)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => moveBullet(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move bullet up"
                    className="rounded-md border border-[var(--gray-line)] p-1.5 text-[var(--cream-dim)] hover:text-[var(--cream)] disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveBullet(idx, 1)}
                    disabled={idx === bullets.length - 1}
                    aria-label="Move bullet down"
                    className="rounded-md border border-[var(--gray-line)] p-1.5 text-[var(--cream-dim)] hover:text-[var(--cream)] disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeBullet(idx)}
                    aria-label="Delete bullet"
                    className="rounded-md border border-[var(--gray-line)] p-1.5 text-[var(--cream-dim)] hover:border-red-500/40 hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Personal Notes */}
          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
              Personal Notes / Recording Reminders
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add personal reminders, demo URLs, recording retakes, etc..."
              className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] placeholder-[var(--cream-dim)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[var(--gray-line)] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-4 py-2 font-mono text-xs font-medium text-[var(--cream-muted)] hover:text-[var(--cream)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-contrast-text)] hover:opacity-90"
            >
              {mode === "add" ? "Add Video" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ModuleModalProps {
  mode: "edit" | "add";
  weeks: Array<{ id: string; title: string }>;
  initialWeekId: string;
  initialModule?: CurriculumModule;
  nextModuleNo: number;
  onClose: () => void;
  onSave: (weekId: string, mod: CurriculumModule) => void;
}

export function ModuleEditModal({
  mode,
  weeks,
  initialWeekId,
  initialModule,
  nextModuleNo,
  onClose,
  onSave,
}: ModuleModalProps) {
  const [weekId, setWeekId] = useState(initialWeekId);
  const [moduleNo, setModuleNo] = useState(initialModule?.moduleNo ?? nextModuleNo);
  const [title, setTitle] = useState(initialModule?.title ?? "");
  const [flow, setFlow] = useState(initialModule?.flow ?? "");
  const [practicalLabel, setPracticalLabel] = useState<"Practical" | "Final Project">(
    initialModule?.practicalLabel ?? "Practical",
  );
  const [practical, setPractical] = useState(initialModule?.practical ?? "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const modNo = Math.max(1, Number(moduleNo) || 1);
    onSave(weekId, {
      id: initialModule?.id ?? `m${pad2(modNo)}`,
      moduleNo: modNo,
      title: title.trim(),
      flow: flow.trim(),
      practicalLabel,
      practical: practical.trim(),
      practicalDone: initialModule?.practicalDone ?? false,
      videos: initialModule?.videos ?? [],
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={mode === "add" ? "Add Module" : "Edit Module"}
    >
      <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--gray-line)] px-5 py-4">
          <h2 className="font-display text-lg font-bold text-[var(--cream)]">
            {mode === "add" ? "Add New Module" : `Edit Module ${pad2(moduleNo)}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--gray-line)] text-[var(--cream-muted)] hover:text-[var(--cream)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Module #
              </label>
              <input
                type="number"
                min={1}
                value={moduleNo}
                onChange={(e) => setModuleNo(Number(e.target.value))}
                className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 font-mono text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Week / Section
              </label>
              <select
                value={weekId}
                onChange={(e) => setWeekId(e.target.value)}
                className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
              >
                {weeks.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
              Module Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. API Testing with Postman"
              className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
              Module Flow (use → between steps)
            </label>
            <input
              type="text"
              value={flow}
              onChange={(e) => setFlow(e.target.value)}
              placeholder="Step 1 → Step 2 → Step 3"
              className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Hands-on Exercise
              </label>
              <div className="flex gap-1">
                {(["Practical", "Final Project"] as const).map((lbl) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setPracticalLabel(lbl)}
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                      practicalLabel === lbl
                        ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.15)] text-[var(--accent)]"
                        : "border-[var(--gray-line)] text-[var(--cream-dim)]"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={2}
              value={practical}
              onChange={(e) => setPractical(e.target.value)}
              placeholder="Describe the module practical or capstone assignment..."
              className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[var(--gray-line)] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-4 py-2 font-mono text-xs font-medium text-[var(--cream-muted)] hover:text-[var(--cream)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-contrast-text)] hover:opacity-90"
            >
              {mode === "add" ? "Add Module" : "Save Module"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface OverviewModalProps {
  data: CurriculumData;
  onClose: () => void;
  onSave: (patch: {
    title: string;
    subtitle: string;
    courseFlow: string;
    practiceEnvHeading: string;
    practiceEnvIntro: string;
    practiceEnvItems: PracticeEnvItem[];
    practiceEnvFooter: string;
  }) => void;
}

export function CourseOverviewEditModal({ data, onClose, onSave }: OverviewModalProps) {
  const [title, setTitle] = useState(data.title);
  const [subtitle, setSubtitle] = useState(data.subtitle);
  const [courseFlow, setCourseFlow] = useState(data.courseFlow);
  const [practiceEnvHeading, setPracticeEnvHeading] = useState(data.practiceEnvHeading);
  const [practiceEnvIntro, setPracticeEnvIntro] = useState(data.practiceEnvIntro);
  const [items, setItems] = useState<PracticeEnvItem[]>(
    data.practiceEnvItems.map((it) => ({ ...it })),
  );
  const [practiceEnvFooter, setPracticeEnvFooter] = useState(data.practiceEnvFooter);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: `env-${pad2(prev.length + 1)}-${Date.now().toString(36)}`, text: "", done: false },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title: title.trim() || data.title,
      subtitle: subtitle.trim(),
      courseFlow: courseFlow.trim(),
      practiceEnvHeading: practiceEnvHeading.trim(),
      practiceEnvIntro: practiceEnvIntro.trim(),
      practiceEnvItems: items
        .map((it) => ({ ...it, text: it.text.trim() }))
        .filter((it) => it.text.length > 0),
      practiceEnvFooter: practiceEnvFooter.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Edit Course Overview"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--gray-line)] px-5 py-4">
          <h2 className="font-display text-lg font-bold text-[var(--cream)]">
            Edit Course Overview & Practice Environment
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--gray-line)] text-[var(--cream-muted)] hover:text-[var(--cream)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto p-5">
          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
              Master Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
              Subtitle
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
              Course Flow
            </label>
            <textarea
              rows={2}
              value={courseFlow}
              onChange={(e) => setCourseFlow(e.target.value)}
              className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-2 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="space-y-2.5 rounded-xl border border-[var(--gray-line)] bg-[var(--bg-deep)]/50 p-3.5">
            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Practice Environment Heading
              </label>
              <input
                type="text"
                value={practiceEnvHeading}
                onChange={(e) => setPracticeEnvHeading(e.target.value)}
                className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-1.5 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Practice Environment Intro
              </label>
              <textarea
                rows={2}
                value={practiceEnvIntro}
                onChange={(e) => setPracticeEnvIntro(e.target.value)}
                className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-1.5 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                  Environment Checklist Items
                </label>
                <button
                  type="button"
                  onClick={addItem}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--gray-line)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[11px] text-[var(--cream)] hover:border-[var(--accent)]"
                >
                  <Plus className="h-3 w-3" /> Add Item
                </button>
              </div>
              <div className="space-y-1.5">
                {items.map((it, idx) => (
                  <div key={it.id} className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={it.text}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((x, i) => (i === idx ? { ...x, text: e.target.value } : x)),
                        )
                      }
                      className="flex-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-1.5 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label="Remove item"
                      className="rounded-md border border-[var(--gray-line)] p-1.5 text-[var(--cream-dim)] hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[var(--cream-muted)]">
                Closing Note (Modules 09 & 10)
              </label>
              <textarea
                rows={2}
                value={practiceEnvFooter}
                onChange={(e) => setPracticeEnvFooter(e.target.value)}
                className="w-full rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-3 py-1.5 text-sm text-[var(--cream)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[var(--gray-line)] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--gray-line)] bg-[var(--bg-deep)] px-4 py-2 font-mono text-xs font-medium text-[var(--cream-muted)] hover:text-[var(--cream)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-contrast-text)] hover:opacity-90"
            >
              Save Overview
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
