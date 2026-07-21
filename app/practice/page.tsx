"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import StepCard from "@/components/StepCard";
import { useHydrated, useStore } from "@/lib/store";
import { buildQueue } from "@/lib/scheduler";
import type { Card, Grade } from "@/lib/types";

export default function Practice() {
  const hydrated = useHydrated();
  const mode = useStore((s) => s.mode);
  const record = useStore((s) => s.record);
  const streak = useStore((s) => s.streak);

  const [queue, setQueue] = useState<Card[] | null>(null);
  const [i, setI] = useState(0);
  const [clean, setClean] = useState(0);

  // Build the session once (so answering doesn't reshuffle mid-session)
  useEffect(() => {
    if (hydrated && queue === null) {
      setQueue(buildQueue(mode, useStore.getState().progress));
    }
  }, [hydrated, queue, mode]);

  if (!hydrated || queue === null) return null;

  const handleDone = (grade: Grade, wasClean: boolean) => {
    record(queue[i].id, grade, wasClean);
    if (wasClean) setClean((c) => c + 1);
    setI((n) => n + 1);
  };

  // Nothing due
  if (queue.length === 0) {
    return (
      <main className="rise flex min-h-[70dvh] flex-col items-center justify-center text-center">
        <p className="text-4xl">✅</p>
        <h2 className="mt-4 text-lg font-semibold">All caught up</h2>
        <p className="mt-1 text-sm text-muted">No cards due right now. Come back later — or review early.</p>
        <button
          onClick={() => setQueue(buildQueue(mode, useStore.getState().progress, true))}
          className="mt-6 min-h-14 w-full rounded-2xl bg-accent font-bold text-ink active:opacity-80"
        >
          Review anyway
        </button>
        <Link href="/" className="mt-3 py-3 font-mono text-sm text-muted">
          ← back home
        </Link>
      </main>
    );
  }

  // Session complete
  if (i >= queue.length) {
    const pct = Math.round((clean / queue.length) * 100);
    return (
      <main className="rise flex min-h-[70dvh] flex-col items-center justify-center text-center">
        <p className="text-4xl">🎯</p>
        <h2 className="mt-4 text-lg font-semibold">Session complete</h2>
        <p className="mt-2 font-mono text-sm text-muted">
          {queue.length} cards · {pct}% clean · 🔥 {streak} day streak
        </p>
        <Link
          href="/"
          className="mt-8 block min-h-14 w-full rounded-2xl bg-accent py-4 font-bold text-ink active:opacity-80"
        >
          Back home
        </Link>
      </main>
    );
  }

  return (
    <main>
      <header className="mb-6 flex items-center gap-4">
        <Link href="/" aria-label="End session" className="p-2 font-mono text-muted">
          ✕
        </Link>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${(i / queue.length) * 100}%` }}
          />
        </div>
        <span className="font-mono text-xs text-muted">
          {i + 1}/{queue.length}
        </span>
      </header>

      <StepCard key={queue[i].id} card={queue[i]} onDone={handleDone} />
    </main>
  );
}