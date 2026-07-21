"use client";
import { useStore } from "@/lib/store";
import type { Mode } from "@/lib/types";

const MODES: { value: Mode; label: string }[] = [
  { value: "javascript", label: "JavaScript" },
  { value: "react", label: "React" },
];

export default function ModeToggle() {
  const mode = useStore((s) => s.mode);
  const setMode = useStore((s) => s.setMode);

  return (
    <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-1">
      {MODES.map((m) => (
        <button
          key={m.value}
          onClick={() => setMode(m.value)}
          className={
            "rounded-xl py-3 font-mono text-sm transition-colors " +
            (mode === m.value
              ? "bg-accent font-bold text-ink"
              : "text-muted active:bg-raised")
          }
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}