import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 24: the narration is the single source of truth for the picture. */
export const SPOT: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const SPOT_END_HOLD = 4.5;

export const SPOT_SECONDS = Math.ceil(
  SPOT[SPOT.length - 1].end + SPOT_END_HOLD,
);
export const SPOT_FRAMES = FPS * SPOT_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = SPOT.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
