import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 22: the narration is the single source of truth for the picture. */
export const DECOY: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const DECOY_END_HOLD = 4.5;

export const DECOY_SECONDS = Math.ceil(
  DECOY[DECOY.length - 1].end + DECOY_END_HOLD,
);
export const DECOY_FRAMES = FPS * DECOY_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = DECOY.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
