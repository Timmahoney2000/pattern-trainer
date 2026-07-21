"use client";
import Link from "next/link";
import ModeToggle from "@/components/ModeToggle";
import { useHydrated, useStore } from "@/lib/store";
import { buildQueue, learnedCount } from "@/lib/scheduler";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <p className="font-mono text-2xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-muted">{label}</p>
    </div>
  );
}

export default function Home() {
  const hydrated = useHydrated();
  const mode = useStore((s) => s.mode);
  const progress = useStore((s) => s.progress);
  const streak = useStore((s) => s.streak);
  const answered = useStore((s) => s.answered);
  const correct = useStore((s) => s.correct);

  const due = hydrated ? buildQueue(mode, progress).length : 0;
  const learned = hydrated ? learnedCount(mode, progress) : 0;
  const accuracy = hydrated && answered > 0 ? `${Math.round((correct / answered) * 100)}%` : "—";

  return (
    <main>
      <header className="mb-8 mt-2">
        <h1 className="font-mono text-2xl font-bold">
          pattern<span className="text-accent">.</span>trainer
          <span className="cursor text-accent">_</span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          Learn which tool to reach for — before you write the code.
        </p>
      </header>

      <ModeToggle />

      <div className="mt-6 grid grid-cols-2 gap-2.5">
        <Stat label="cards due" value={hydrated ? String(due) : "·"} />
        <Stat label="day streak" value={hydrated ? `🔥 ${streak}` : "·"} />
        <Stat label="accuracy" value={accuracy} />
        <Stat label="patterns learned" value={hydrated ? String(learned) : "·"} />
      </div>

      <Link
        href="/practice"
        className="mt-6 block min-h-14 rounded-2xl bg-accent py-4 text-center text-base font-bold text-ink shadow-[0_0_50px] shadow-accent/20 active:opacity-80"
      >
        Start practice →
      </Link>

      <p className="mt-3 text-center font-mono text-xs text-muted">
        {hydrated && due > 0 ? `${due} card${due === 1 ? "" : "s"} in today's session` : " "}
      </p>
    </main>
  );
}