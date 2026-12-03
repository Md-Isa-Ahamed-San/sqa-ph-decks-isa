import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { getDeckMeta, loadScript, scriptRegistry } from "~/decks";
import { getStudySlugs } from "~/lib/study";
import { ScriptText } from "~/components/ui/ScriptText";
import { ThemeButton } from "~/components/ui/ThemeButton";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(scriptRegistry).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = getDeckMeta(slug);
  return { title: meta ? `Script — ${meta.title}` : "Script Not Found" };
}

export default async function ScriptPage({ params }: Props) {
  const { slug } = await params;
  const meta = getDeckMeta(slug);
  const script = await loadScript(slug);
  if (!meta || !script) notFound();
  const hasStudy = getStudySlugs().includes(slug);

  return (
    <main className="min-h-screen bg-[var(--bg-deep)] text-[var(--cream)] antialiased transition-colors">
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:opacity-80"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All decks
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href={`/deck/${meta.slug}`}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs text-[var(--cream)] hover:border-[var(--accent)]"
            >
              Open Deck <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {hasStudy && (
              <Link
                href={`/study/${meta.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--purple-border)] bg-[var(--purple-bg)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)]"
              >
                <BookOpen className="h-3.5 w-3.5" /> Study Pack
              </Link>
            )}
            <ThemeButton />
          </div>
        </div>

        <header className="mt-6 border-b border-[var(--gray-line)] pb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Module {String(meta.module).padStart(2, "0")} · Video {String(meta.videoNo).padStart(2, "0")} · Script
          </p>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-[var(--cream)]">{meta.title}</h1>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-[var(--cream-muted)]">
            <span><b className="text-[var(--orange)]">Important</b></span>
            <span className="text-[var(--blue)]">English term</span>
            <span className="text-[var(--qc-accent)]">১২৩ Number</span>
            <span className="rounded border border-[var(--red-border)] bg-[var(--red-bg)] px-1.5 text-[var(--red)]">▶ instruction (don&apos;t say aloud)</span>
          </p>
        </header>

        <div className="mt-8 flex flex-col gap-5">
          {script.map((s, i) => (
            <section
              key={i}
              className="rounded-2xl border border-[var(--gray-line)] bg-[var(--bg-card)] p-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="rounded-md bg-[rgba(var(--accent-rgb),0.15)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-lg font-bold text-[var(--cream)]">{s.title}</h2>
              </div>
              <p
                className="bangla mt-4 text-[var(--cream)]"
                style={{ fontSize: 22, lineHeight: 1.9 }}
              >
                <ScriptText text={s.text} />
              </p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
