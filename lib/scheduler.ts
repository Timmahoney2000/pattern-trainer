import { CARDS } from "./questions";
import type { Card, CardProgress, Mode } from "./types";

const NEW_PER_SESSION = 5;
const SESSION_SIZE = 10;

export function buildQueue(
  mode: Mode,
  progress: Record<string, CardProgress>,
  force = false
): Card[] {
  const now = Date.now();
  const pool = CARDS.filter((c) => c.mode === mode);

  const due = pool
    .filter((c) => progress[c.id] && progress[c.id].due <= now)
    .sort((a, b) => progress[a.id].due - progress[b.id].due);

  const fresh = pool.filter((c) => !progress[c.id]).slice(0, NEW_PER_SESSION);

  const queue = [...due, ...fresh].slice(0, SESSION_SIZE);
  if (queue.length > 0 || !force) return queue;

  // "Review anyway": nothing due, so bring back the soonest-due cards
  return pool
    .filter((c) => progress[c.id])
    .sort((a, b) => progress[a.id].due - progress[b.id].due)
    .slice(0, NEW_PER_SESSION);
}

export function learnedCount(mode: Mode, progress: Record<string, CardProgress>): number {
  return CARDS.filter((c) => c.mode === mode && (progress[c.id]?.interval ?? 0) >= 3).length;
}