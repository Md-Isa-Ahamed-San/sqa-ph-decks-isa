"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Check, FileText, Pencil } from "lucide-react";
import {
  pad2,
  type CurriculumModule,
  type CurriculumVideo,
  type CurriculumWeek,
  type LinkedDeckResource,
  type VideoMilestones,
  type VideoStatus,
} from "~/lib/curriculum";

interface CurriculumTableViewProps {
  weeks: CurriculumWeek[];
  linkedMap: Map<string, LinkedDeckResource>;
  onToggleDone: (weekId: string, moduleId: string, videoId: string) => void;
  onChangeStatus: (
    weekId: string,
    moduleId: string,
    videoId: string,
    status: VideoStatus,
  ) => void;
  onToggleMilestone: (
    weekId: string,
    moduleId: string,
    videoId: string,
    key: keyof VideoMilestones,
  ) => void;
  onEditVideo: (weekId: string, mod: CurriculumModule, video: CurriculumVideo) => void;
}

const MILESTONE_ITEMS: Array<{ key: keyof VideoMilestones; short: string; label: string }> = [
  { key: "slides", short: "SL", label: "Slides" },
  { key: "script", short: "SC", label: "Script" },
  { key: "recorded", short: "REC", label: "Recorded" },
  { key: "study", short: "ST", label: "Study" },
];

export function CurriculumTableView({
  weeks,
  linkedMap,
  onToggleDone,
  onChangeStatus,
  onToggleMilestone,
  onEditVideo,
}: CurriculumTableViewProps) {
  return (
    <div className="space-y-6">
      {weeks.map((week) => (
        <section key={week.id} className="space-y-4">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg font-extrabold text-[var(--cream)]">
              {week.title}
            </h2>
            {week.isBonus && (
              <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-amber-300">
                Optional Bonus
              </span>
            )}
          </div>

          {week.modules.map((mod) => {
            const doneCount = mod.videos.filter((v) => v.status === "done").length;
            return (
              <div
                key={mod.id}
                className="overflow-hidden rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gray-line)] bg-[var(--bg-deep)]/50 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-md bg-[rgba(var(--accent-rgb),0.15)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--accent)]">
                      M{pad2(mod.moduleNo)}
                    </span>
                    <h3 className="font-display text-sm font-bold text-[var(--cream)] sm:text-base">
                      {mod.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[var(--cream-muted)]">
                    {doneCount}/{mod.videos.length} done
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--gray-line)] bg-[var(--bg-deep)]/30 font-mono text-[11px] uppercase tracking-wider text-[var(--cream-dim)]">
                        <th className="w-10 px-3 py-2.5 text-center">Done</th>
                        <th className="w-20 px-3 py-2.5">Video</th>
                        <th className="px-3 py-2.5">Topic Title & Core Focus</th>
                        <th className="px-3 py-2.5">Key Deliverable</th>
                        <th className="w-40 px-3 py-2.5">Milestones</th>
                        <th className="w-32 px-3 py-2.5">Status</th>
                        <th className="w-36 px-3 py-2.5 text-right">Links / Edit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--gray-line)]">
                      {mod.videos.map((vid) => {
                        const isDone = vid.status === "done";
                        const linked = linkedMap.get(`${mod.moduleNo}-${vid.videoNo}`);
                        return (
                          <tr
                            key={vid.id}
                            className={`transition-colors hover:bg-[var(--bg-deep)]/40 ${
                              isDone ? "opacity-75" : ""
                            }`}
                          >
                            <td className="px-3 py-3 text-center">
                              <button
                                type="button"
                                onClick={() => onToggleDone(week.id, mod.id, vid.id)}
                                aria-label={isDone ? "Mark as not done" : "Mark as done"}
                                className={`mx-auto flex h-5 w-5 items-center justify-center rounded-md border transition-colors ${
                                  isDone
                                    ? "border-emerald-500 bg-emerald-500 text-slate-950"
                                    : "border-[var(--cream-dim)]/50 bg-[var(--bg-deep)] hover:border-[var(--accent)]"
                                }`}
                              >
                                {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                              </button>
                            </td>
                            <td className="px-3 py-3 font-mono text-xs font-semibold text-[var(--accent)]">
                              V{pad2(vid.videoNo)}
                            </td>
                            <td className="px-3 py-3">
                              <p
                                className={`font-semibold text-[var(--cream)] ${
                                  isDone ? "line-through opacity-80" : ""
                                }`}
                              >
                                {vid.title}
                              </p>
                              {vid.coreFocus && (
                                <p className="mt-0.5 text-xs text-[var(--cream-muted)]">
                                  {vid.coreFocus}
                                </p>
                              )}
                            </td>
                            <td className="px-3 py-3 text-xs text-[var(--cream-muted)]">
                              {vid.keyDeliverable || "—"}
                            </td>
                            <td className="px-3 py-3">
                              <div className="flex flex-wrap gap-1">
                                {MILESTONE_ITEMS.map((m) => (
                                  <button
                                    key={m.key}
                                    type="button"
                                    title={`Toggle ${m.label}`}
                                    onClick={() =>
                                      onToggleMilestone(week.id, mod.id, vid.id, m.key)
                                    }
                                    className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                                      vid.milestones[m.key]
                                        ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                                        : "border-[var(--gray-line)] bg-[var(--bg-deep)] text-[var(--cream-dim)] hover:text-[var(--cream)]"
                                    }`}
                                  >
                                    {m.short}
                                  </button>
                                ))}
                              </div>
                            </td>
                            <td className="px-3 py-3">
                              <select
                                value={vid.status}
                                onChange={(e) =>
                                  onChangeStatus(
                                    week.id,
                                    mod.id,
                                    vid.id,
                                    e.target.value as VideoStatus,
                                  )
                                }
                                aria-label="Video status"
                                className={`rounded-lg border px-2 py-1 font-mono text-[11px] font-medium focus:outline-none ${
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
                            </td>
                            <td className="px-3 py-3 text-right">
                              <div className="inline-flex items-center gap-1">
                                {linked && (
                                  <>
                                    <Link
                                      href={`/deck/${linked.slug}`}
                                      title="Open Slide Deck"
                                      className="rounded-md bg-[var(--accent)] px-1.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent-contrast-text)]"
                                    >
                                      <ArrowUpRight className="h-3 w-3" />
                                    </Link>
                                    {linked.hasScript && (
                                      <Link
                                        href={`/script/${linked.slug}`}
                                        title="Open Script"
                                        className="rounded-md border border-[var(--gray-line)] p-1 text-[var(--cream-muted)] hover:text-[var(--accent)]"
                                      >
                                        <FileText className="h-3 w-3" />
                                      </Link>
                                    )}
                                    {linked.hasStudy && (
                                      <Link
                                        href={`/study/${linked.slug}`}
                                        title="Open Study Pack"
                                        className="rounded-md border border-[var(--gray-line)] p-1 text-[var(--cream-muted)] hover:text-[var(--accent)]"
                                      >
                                        <BookOpen className="h-3 w-3" />
                                      </Link>
                                    )}
                                  </>
                                )}
                                <button
                                  type="button"
                                  onClick={() => onEditVideo(week.id, mod, vid)}
                                  title="Edit video"
                                  className="rounded-md border border-[var(--gray-line)] p-1 text-[var(--cream-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
