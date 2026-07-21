"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useEffect, useState } from "react";
import type { CardProgress, Grade, Mode } from "./types";

const DAY = 86_400_000;
const today = () => new Date().toISOString().slice(0, 10);

interface State {
  mode: Mode;
  progress: Record<string, CardProgress>;
  answered: number;
  correct: number;
  streak: number;
  bestStreak: number;
  lastDay: string | null;
  setMode: (m: Mode) => void;
  record: (id: string, grade: Grade, clean: boolean) => void;
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      mode: "javascript",
      progress: {},
      answered: 0,
      correct: 0,
      streak: 0,
      bestStreak: 0,
      lastDay: null,

      setMode: (mode) => set({ mode }),

      record: (id, grade, clean) => {
        const s = get();
        const prev = s.progress[id] ?? { interval: 0, due: 0, seen: 0 };

        // Simple 3-bucket scheduling (FSRS can replace this later)
        let interval = prev.interval;
        let due = Date.now();
        if (grade === "hard") {
          interval = 0;
          due += 10 * 60 * 1000; // back in 10 minutes
        } else if (grade === "okay") {
          interval = Math.max(1, Math.round(interval * 1.5));
          due += interval * DAY;
        } else {
          interval = Math.max(3, Math.round(interval * 2.5));
          due += interval * DAY;
        }

        // Streak: increments once per calendar day of practice
        const t = today();
        let { streak, bestStreak, lastDay } = s;
        if (lastDay !== t) {
          const yesterday = new Date(Date.now() - DAY).toISOString().slice(0, 10);
          streak = lastDay === yesterday ? streak + 1 : 1;
          bestStreak = Math.max(bestStreak, streak);
          lastDay = t;
        }

        set({
          progress: { ...s.progress, [id]: { interval, due, seen: prev.seen + 1 } },
          answered: s.answered + 1,
          correct: s.correct + (clean ? 1 : 0),
          streak,
          bestStreak,
          lastDay,
        });
      },
    }),
    { name: "pattern-trainer" }
  )
);

/** Avoids SSR/localStorage hydration mismatch */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}