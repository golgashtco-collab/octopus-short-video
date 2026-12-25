import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 21, the seventh long film: the profit that cannot pay a wage. */
export const CASH_LONG: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const CASH_END_HOLD = 12;

export const CASH_SECONDS = Math.ceil(
  CASH_LONG[CASH_LONG.length - 1].end + CASH_END_HOLD,
);
export const CASH_FRAMES = FPS * CASH_SECONDS;

/** Twelve chapters of fourteen beats each. */
export const CHAPTER_CASH_TITLES = [
  "THE PROFIT",
  "THE LEDGER",
  "THE SIXTY",
  "THE SEVEN",
  "THE TWIST",
  "THE CYCLE",
  "THE WALL",
  "THE FORECAST",
  "THE DISCOUNT",
  "THE FACTOR",
  "THE FIX",
  "THE ANSWER",
];

export const chapterCashOf = (id: string) =>
  Math.floor((Number(id) - 1) / 14) + 1;

export const beat = (id: string): NarrationLine => {
  const line = CASH_LONG.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
