import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 19, the fifth long film: the page you sign when someone buys in. */
export const RAISE_LONG: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const RAISE_END_HOLD = 12;

export const RAISE_SECONDS = Math.ceil(
  RAISE_LONG[RAISE_LONG.length - 1].end + RAISE_END_HOLD,
);
export const RAISE_FRAMES = FPS * RAISE_SECONDS;

/** Twelve chapters of fourteen beats each. */
export const CHAPTER_RAISE_TITLES = [
  "THE OFFER",
  "THE NUMBER",
  "THE TABLE",
  "THE ROUNDS",
  "THE TWIST",
  "THE PREFERENCE",
  "THE BOARD",
  "THE PRO-RATA",
  "THE SALE",
  "THE SIGNATURE",
  "THE CLEAN PAGE",
  "THE ANSWER",
];

export const chapterRaiseOf = (id: string) =>
  Math.floor((Number(id) - 1) / 14) + 1;

export const beat = (id: string): NarrationLine => {
  const line = RAISE_LONG.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
