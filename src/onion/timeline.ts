import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 8: the narration is the single source of truth for the picture. */
export const ONION: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const ONION_END_HOLD = 4.5;

export const ONION_SECONDS = Math.ceil(
  ONION[ONION.length - 1].end + ONION_END_HOLD,
);
export const ONION_FRAMES = FPS * ONION_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = ONION.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
