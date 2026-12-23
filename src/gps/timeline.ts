import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 17, the third long film: thirty-one clocks above your head. */
export const GPS_LONG: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const GPS_END_HOLD = 12;

export const GPS_SECONDS = Math.ceil(
  GPS_LONG[GPS_LONG.length - 1].end + GPS_END_HOLD,
);
export const GPS_FRAMES = FPS * GPS_SECONDS;

/** Twelve chapters of fourteen beats each. */
export const CHAPTER_GPS_TITLES = [
  "THE QUESTION",
  "THE SKY",
  "THE CLOCK",
  "THE FOUR",
  "THE TWIST",
  "THE ERRORS",
  "THE SIGNAL",
  "THE GROUND",
  "THE HISTORY",
  "THE OTHERS",
  "THE LIMITS",
  "THE ANSWER",
];

export const chapterGpsOf = (id: string) =>
  Math.floor((Number(id) - 1) / 14) + 1;

export const beat = (id: string): NarrationLine => {
  const line = GPS_LONG.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
