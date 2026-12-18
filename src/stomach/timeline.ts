import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 3: the narration is the single source of truth for the picture. */
export const STOMACH: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const STOMACH_END_HOLD = 4.5;

export const STOMACH_SECONDS = Math.ceil(
  STOMACH[STOMACH.length - 1].end + STOMACH_END_HOLD,
);
export const STOMACH_FRAMES = FPS * STOMACH_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = STOMACH.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
