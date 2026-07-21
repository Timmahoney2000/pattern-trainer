"use client";
import { useState } from "react";
import type { Card, CardType, Grade, Step } from "@/lib/types";

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, "").replace(/;+$/, "");

const TYPE_LABEL: Record<CardType, string> = {
  "multiple-choice": "multiple choice",
  guided: "guided",
  template: "template",
  "fill-blank": "fill in the blank",
  "predict-output": "predict the output",
  "find-bug": "find the bug",
};

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="mt-4 overflow-x-auto rounded-xl border border-line bg-raised p-4 font-mono text-sm leading-relaxed">
      {code}
    </pre>
  );
}

function ChoiceStep({
  step,
  onPass,
  onMiss,
}: {
  step: Extract<Step, { kind: "choice" }>;
  onPass: () => void;
  onMiss: () => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const solved = picked === step.answer;

  const pick = (c: string) => {
    if (solved) return;
    setPicked(c);
    if (c === step.answer) setTimeout(onPass, 500);
    else onMiss();
  };

  return (
    <div>
      <p className="mt-5 text-sm text-muted">{step.prompt}</p>
      {step.code && <CodeBlock code={step.code} />}
      <div className="mt-4 grid gap-2.5">
        {step.choices.map((c) => {
          const isPicked = picked === c;
          const cls = isPicked
            ? c === step.answer
              ? "border-good bg-good/10 text-good"
              : "shake border-bad bg-bad/10 text-bad"
            : "border-line bg-surface active:bg-raised";
          return (
            <button
              key={c}
              onClick={() => pick(c)}
              className={`min-h-14 rounded-2xl border px-4 py-3 text-left font-mono text-sm transition-colors ${cls}`}
            >
              {c}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function InputStep({
  step,
  onPass,
  onMiss,
}: {
  step: Extract<Step, { kind: "input" }>;
  onPass: () => void;
  onMiss: () => void;
}) {
  const [val, setVal] = useState("");
  const [status, setStatus] = useState<"idle" | "wrong" | "right">("idle");
  const [tries, setTries] = useState(0);

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "right") return;
    if (step.accept.map(norm).includes(norm(val))) {
      setStatus("right");
      setTimeout(onPass, 500);
    } else {
      setStatus("wrong");
      setTries((t) => t + 1);
      onMiss();
    }
  };

  const border =
    status === "right" ? "border-good" : status === "wrong" ? "shake border-bad" : "border-line";

  return (
    <form onSubmit={check}>
      <p className="mt-5 text-sm text-muted">{step.prompt}</p>
      {step.code && <CodeBlock code={step.code} />}
      <input
        autoFocus
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        value={val}
        onChange={(e) => {
          setVal(e.target.value);
          if (status === "wrong") setStatus("idle");
        }}
        placeholder={step.placeholder ?? "type your answer"}
        className={`mt-4 w-full rounded-2xl border bg-surface px-4 py-4 font-mono text-sm outline-none placeholder:text-muted/50 focus:border-accent ${border}`}
      />
      {tries >= 2 && status !== "right" && (
        <p className="mt-2 font-mono text-xs text-muted">
          Answer: <span className="text-accent">{step.accept[0]}</span> — type it to lock it in.
        </p>
      )}
      <button
        type="submit"
        className="mt-3 min-h-14 w-full rounded-2xl bg-accent font-bold text-ink active:opacity-80"
      >
        Check
      </button>
    </form>
  );
}

function Reveal({ card, onGrade }: { card: Card; onGrade: (g: Grade) => void }) {
  return (
    <div className="rise">
      {card.solution && <CodeBlock code={card.solution} />}
      <p className="mt-4 text-sm leading-relaxed text-muted">{card.explanation}</p>
      <p className="mt-8 text-center text-xs uppercase tracking-widest text-muted">
        How did that feel?
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {(
          [
            ["easy", "😀", "Easy", "few days"],
            ["okay", "😐", "Okay", "tomorrow"],
            ["hard", "😕", "Hard", "10 min"],
          ] as const
        ).map(([grade, emoji, label, when]) => (
          <button
            key={grade}
            onClick={() => onGrade(grade)}
            className="min-h-20 rounded-2xl border border-line bg-surface py-3 active:bg-raised"
          >
            <span className="block text-2xl">{emoji}</span>
            <span className="mt-1 block text-sm font-semibold">{label}</span>
            <span className="block font-mono text-[10px] text-muted">{when}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function StepCard({
  card,
  onDone,
}: {
  card: Card;
  onDone: (grade: Grade, clean: boolean) => void;
}) {
  const [i, setI] = useState(0);
  const [missed, setMissed] = useState(false);
  const revealing = i >= card.steps.length;
  const step = card.steps[i];

  return (
    <div className="rise" key={`${card.id}-${i}`}>
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        {card.topic} · {TYPE_LABEL[card.type]}
      </p>
      <h2 className="mt-2 text-lg font-semibold leading-snug">{card.question}</h2>

      {!revealing ? (
        <>
          {card.steps.length > 1 && (
            <p className="mt-1 font-mono text-xs text-muted">
              step {i + 1} / {card.steps.length}
            </p>
          )}
          {step.kind === "choice" ? (
            <ChoiceStep
              key={i}
              step={step}
              onPass={() => setI(i + 1)}
              onMiss={() => setMissed(true)}
            />
          ) : (
            <InputStep
              key={i}
              step={step}
              onPass={() => setI(i + 1)}
              onMiss={() => setMissed(true)}
            />
          )}
        </>
      ) : (
        <Reveal card={card} onGrade={(g) => onDone(g, !missed)} />
      )}
    </div>
  );
}