import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 13, the long film: a night of sleep, stage by stage. */
export const SLEEP_LONG: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const SLEEP_END_HOLD = 12;

export const SLEEP_SECONDS = Math.ceil(
  SLEEP_LONG[SLEEP_LONG.length - 1].end + SLEEP_END_HOLD,
);
export const SLEEP_FRAMES = FPS * SLEEP_SECONDS;

/** Twelve chapters of fourteen beats each. */
export const CHAPTER_SLEEP_TITLES = [
  "THE QUESTION",
  "THE PRESSURE",
  "THE CLOCK",
  "THE STAGES",
  "THE TWIST",
  "THE MEMORY",
  "THE DREAM",
  "THE NIGHT OWLS",
  "THE CRASH",
  "THE ANIMALS",
  "THE COST",
  "THE ANSWER",
];

export const chapterSleepOf = (id: string) =>
  Math.floor((Number(id) - 1) / 14) + 1;

export const beat = (id: string): NarrationLine => {
  const line = SLEEP_LONG.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
