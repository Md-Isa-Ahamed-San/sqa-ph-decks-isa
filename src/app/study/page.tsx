import type { Metadata } from "next";
import { scriptRegistry } from "~/decks";
import { getAllStudySummaries } from "~/lib/study";
import { StudyHubClient } from "~/components/study/StudyHubClient";

export const metadata: Metadata = {
  title: "Study Materials Hub — SQA Course · Programming Hero",
  description:
    "Deep Dive notes, Teaching Packs, Interview Q&A, and Quick Revision Cheat Sheets for the SQA Course.",
};

export default function StudyHubPage() {
  const summaries = getAllStudySummaries();
  return <StudyHubClient summaries={summaries} scriptSlugs={Object.keys(scriptRegistry)} />;
}
