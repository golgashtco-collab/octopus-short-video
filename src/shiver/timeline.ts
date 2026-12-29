import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 30: the narration is the single source of truth for the picture. */
export const SHIVER: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const SHIVER_END_HOLD = 4.5;

export const SHIVER_SECONDS = Math.ceil(
  SHIVER[SHIVER.length - 1].end + SHIVER_END_HOLD,
);
export const SHIVER_FRAMES = FPS * SHIVER_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = SHIVER.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
