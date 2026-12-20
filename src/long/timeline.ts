import { FPS } from "../timeline";
import narration from "./narration.json";

// Re-typed for the landscape film so the words and the picture keep one shape.
export type LongLine = {
  id: string;
  start: number;
  end: number;
  text: string;
  screen: string[];
};

/** The long-form film: the narration is the single source of truth. */
export const TIME_LONG: readonly LongLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const LONG_END_HOLD = 6;

export const LONG_SECONDS = Math.ceil(
  TIME_LONG[TIME_LONG.length - 1].end + LONG_END_HOLD,
);
export const LONG_FRAMES = FPS * LONG_SECONDS;

/** Six chapters of eight beats each; the stage and the label read this. */
export const chapterOf = (id: string) => Math.floor((Number(id) - 1) / 8) + 1;

export const CHAPTER_TITLES = [
  "THE PARADOX",
  "THE PROPORTION",
  "THE MEMORY",
  "THE TWIST",
  "THE CONTROLS",
  "THE ANSWER",
];

export const beat = (id: string): LongLine => {
  const line = TIME_LONG.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
