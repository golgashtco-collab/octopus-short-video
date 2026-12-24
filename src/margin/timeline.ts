import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 20, the sixth long film: the bestseller that pays the rent, or eats it. */
export const MARGIN_LONG: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const MARGIN_END_HOLD = 12;

export const MARGIN_SECONDS = Math.ceil(
  MARGIN_LONG[MARGIN_LONG.length - 1].end + MARGIN_END_HOLD,
);
export const MARGIN_FRAMES = FPS * MARGIN_SECONDS;

/** Twelve chapters of fourteen beats each. */
export const CHAPTER_MARGIN_TITLES = [
  "THE BESTSELLER",
  "THE MARGIN",
  "THE RENT",
  "THE TWIST",
  "THE MENU",
  "THE APP",
  "THE PRICE",
  "THE REGULARS",
  "THE DISCOUNT",
  "THE NUMBERS",
  "THE FIX",
  "THE ANSWER",
];

export const chapterMarginOf = (id: string) =>
  Math.floor((Number(id) - 1) / 14) + 1;

export const beat = (id: string): NarrationLine => {
  const line = MARGIN_LONG.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
