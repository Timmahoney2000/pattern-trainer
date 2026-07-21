export type Mode = "javascript" | "react";
export type Grade = "easy" | "okay" | "hard";

export type Step =
  | { kind: "choice"; prompt: string; code?: string; choices: string[]; answer: string }
  | { kind: "input"; prompt: string; code?: string; accept: string[]; placeholder?: string };

export type CardType =
  | "multiple-choice"
  | "guided"
  | "template"
  | "fill-blank"
  | "predict-output"
  | "find-bug";

export interface Card {
  id: string;
  mode: Mode;
  topic: string;
  difficulty: 1 | 2 | 3;
  type: CardType;
  question: string;
  steps: Step[];
  solution?: string;
  explanation: string;
}

export interface CardProgress {
  interval: number; // days; 0 = still learning
  due: number; // epoch ms
  seen: number;
}