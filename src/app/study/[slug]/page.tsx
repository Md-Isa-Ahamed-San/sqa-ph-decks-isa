import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { scriptRegistry } from "~/decks";
import { getStudySlugs, loadStudyPack } from "~/lib/study";
import { StudyReader } from "~/components/study/StudyReader";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pack = loadStudyPack(slug);
  return {
    title: pack ? `Study — ${pack.meta.title}` : "Study Pack Not Found",
    description: pack
      ? `Deep Dive, Teaching Pack, and Quick Notes for ${pack.meta.title}`
      : undefined,
  };
}

export default async function StudyPackPage({ params }: Props) {
  const { slug } = await params;
  const pack = loadStudyPack(slug);
  if (!pack) notFound();

  return <StudyReader pack={pack} hasScript={slug in scriptRegistry} />;
}
