import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 23: the narration is the single source of truth for the picture. */
export const NINE: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const NINE_END_HOLD = 4.5;

export const NINE_SECONDS = Math.ceil(
  NINE[NINE.length - 1].end + NINE_END_HOLD,
);
export const NINE_FRAMES = FPS * NINE_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = NINE.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
