import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getDeckMeta, loadScript, scriptRegistry } from "~/decks";
import { ScriptText } from "~/components/ui/ScriptText";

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

  return (
    <main className="min-h-screen bg-[#090615] text-[#EDE9FE] antialiased">
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-300 hover:text-violet-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All decks
        </Link>

        <header className="mt-6 border-b border-white/[0.08] pb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-violet-300">
            Module {String(meta.module).padStart(2, "0")} · Video {String(meta.videoNo).padStart(2, "0")} · Script
          </p>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-white">{meta.title}</h1>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-slate-400">
            <span><b className="text-amber-300">Important</b></span>
            <span className="text-sky-300">English term</span>
            <span className="text-emerald-300">১২৩ Number</span>
            <span className="rounded border border-rose-400/30 bg-rose-500/10 px-1.5 text-rose-300">▶ instruction (don't say aloud)</span>
          </p>
        </header>

        <div className="mt-8 flex flex-col gap-5">
          {script.map((s, i) => (
            <section
              key={i}
              className="rounded-2xl border border-white/[0.08] bg-[#120D28]/70 p-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="rounded-md bg-violet-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-violet-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-lg font-bold text-white">{s.title}</h2>
              </div>
              <p
                className="bangla mt-4 text-slate-200"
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
