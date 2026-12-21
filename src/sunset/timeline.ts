import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 12: the narration is the single source of truth for the picture. */
export const SUNSET: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const SUNSET_END_HOLD = 4.5;

export const SUNSET_SECONDS = Math.ceil(
  SUNSET[SUNSET.length - 1].end + SUNSET_END_HOLD,
);
export const SUNSET_FRAMES = FPS * SUNSET_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = SUNSET.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
