import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 27, the eighth long film: seven shortcuts the brain takes. */
export const BIAS_LONG: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const BIAS_END_HOLD = 12;

export const BIAS_SECONDS = Math.ceil(
  BIAS_LONG[BIAS_LONG.length - 1].end + BIAS_END_HOLD,
);
export const BIAS_FRAMES = FPS * BIAS_SECONDS;

/** Twelve chapters of fourteen beats each. */
export const CHAPTER_BIAS_TITLES = [
  "THE QUESTION",
  "THE ANCHOR",
  "THE EASY",
  "THE PAST",
  "THE TWIST",
  "THE SUNK",
  "THE HALO",
  "THE OVER",
  "THE GROUP",
  "THE MACHINE",
  "THE FIX",
  "THE ANSWER",
];

export const chapterBiasOf = (id: string) =>
  Math.floor((Number(id) - 1) / 14) + 1;

export const beat = (id: string): NarrationLine => {
  const line = BIAS_LONG.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
