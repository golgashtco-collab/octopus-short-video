import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 9: the narration is the single source of truth for the picture. */
export const BREAD: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const BREAD_END_HOLD = 4.5;

export const BREAD_SECONDS = Math.ceil(
  BREAD[BREAD.length - 1].end + BREAD_END_HOLD,
);
export const BREAD_FRAMES = FPS * BREAD_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = BREAD.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
