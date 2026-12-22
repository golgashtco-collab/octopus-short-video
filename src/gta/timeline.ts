import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 15, the second long film: the game's state and the real one. */
export const GTA_LONG: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const GTA_END_HOLD = 12;

export const GTA_SECONDS = Math.ceil(
  GTA_LONG[GTA_LONG.length - 1].end + GTA_END_HOLD,
);
export const GTA_FRAMES = FPS * GTA_SECONDS;

/** Twelve chapters of fourteen beats each. */
export const CHAPTER_GTA_TITLES = [
  "THE QUESTION",
  "THE MAP",
  "THE EDIT",
  "THE RESEARCH",
  "THE TWIST",
  "THE CROWD",
  "THE WEATHER",
  "THE SCALE",
  "THE KINDNESS",
  "THE PRICE",
  "THE HOLIDAY",
  "THE ANSWER",
];

export const chapterGtaOf = (id: string) =>
  Math.floor((Number(id) - 1) / 14) + 1;

export const beat = (id: string): NarrationLine => {
  const line = GTA_LONG.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
