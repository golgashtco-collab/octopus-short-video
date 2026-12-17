import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 2: the narration is the single source of truth for the picture. */
export const HEARTS: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const HEARTS_END_HOLD = 4.5;

export const HEARTS_SECONDS = Math.ceil(
  HEARTS[HEARTS.length - 1].end + HEARTS_END_HOLD,
);
export const HEARTS_FRAMES = FPS * HEARTS_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = HEARTS.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
