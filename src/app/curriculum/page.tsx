import type { Metadata } from "next";
import { loadCurriculumServer } from "~/lib/curriculum-server";
import { CurriculumClient } from "~/components/curriculum/CurriculumClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Master Curriculum & Video Plan — SQA Course · Programming Hero",
  description:
    "Interactive Master Curriculum & Video Plan for the SQA Course — view, edit, track progress, and mark videos, milestones, and practicals as done.",
};

export default function CurriculumPage() {
  const payload = loadCurriculumServer();

  return (
    <CurriculumClient
      initialData={payload.data}
      initialRawMarkdown={payload.rawMarkdown}
      initialContentHash={payload.contentHash}
      linkedResources={payload.linkedResources}
    />
  );
}
