import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 16: the narration is the single source of truth for the picture. */
export const HICCUP: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const HICCUP_END_HOLD = 4.5;

export const HICCUP_SECONDS = Math.ceil(
  HICCUP[HICCUP.length - 1].end + HICCUP_END_HOLD,
);
export const HICCUP_FRAMES = FPS * HICCUP_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = HICCUP.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
