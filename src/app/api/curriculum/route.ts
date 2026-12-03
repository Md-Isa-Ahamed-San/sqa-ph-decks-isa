import { NextResponse } from "next/server";
import { z } from "zod";
import { loadCurriculumServer, saveCurriculumToDisk } from "~/lib/curriculum-server";

export const dynamic = "force-dynamic";

const VideoMilestonesSchema = z.object({
  slides: z.boolean(),
  script: z.boolean(),
  recorded: z.boolean(),
  study: z.boolean(),
});

const VideoProgressEntrySchema = z.object({
  status: z.enum(["todo", "in-progress", "done"]),
  milestones: VideoMilestonesSchema,
  notes: z.string(),
  bulletDoneIds: z.array(z.string()),
});

const CurriculumProgressSchema = z.object({
  updatedAt: z.string(),
  videos: z.record(z.string(), VideoProgressEntrySchema),
  modulePracticalDone: z.record(z.string(), z.boolean()),
  practiceEnvDone: z.record(z.string(), z.boolean()),
});

const SavePayloadSchema = z.object({
  markdown: z.string().min(10).optional(),
  progress: CurriculumProgressSchema,
});

export async function GET() {
  try {
    const payload = loadCurriculumServer();
    return NextResponse.json(payload);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load curriculum";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = SavePayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid curriculum payload", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const result = saveCurriculumToDisk(parsed.data.markdown, parsed.data.progress);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to save curriculum";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
