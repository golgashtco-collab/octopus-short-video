import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 18, the fourth long film: two pots and the page that saves a friendship. */
export const TRUCK_LONG: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const TRUCK_END_HOLD = 12;

export const TRUCK_SECONDS = Math.ceil(
  TRUCK_LONG[TRUCK_LONG.length - 1].end + TRUCK_END_HOLD,
);
export const TRUCK_FRAMES = FPS * TRUCK_SECONDS;

/** Twelve chapters of fourteen beats each. */
export const CHAPTER_TRUCK_TITLES = [
  "THE QUESTION",
  "THE NIGHTS",
  "THE SALARY",
  "THE DIVIDEND",
  "THE TWIST",
  "THE DEADLOCK",
  "THE RIGHTS",
  "THE GROWTH",
  "THE EXIT",
  "THE PRICE",
  "THE CLAUSE",
  "THE ANSWER",
];

export const chapterTruckOf = (id: string) =>
  Math.floor((Number(id) - 1) / 14) + 1;

export const beat = (id: string): NarrationLine => {
  const line = TRUCK_LONG.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
