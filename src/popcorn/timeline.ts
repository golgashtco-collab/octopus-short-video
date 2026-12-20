import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 7: the narration is the single source of truth for the picture. */
export const POPCORN: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const POPCORN_END_HOLD = 4.5;

export const POPCORN_SECONDS = Math.ceil(
  POPCORN[POPCORN.length - 1].end + POPCORN_END_HOLD,
);
export const POPCORN_FRAMES = FPS * POPCORN_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = POPCORN.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
