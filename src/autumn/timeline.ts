import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 11: the narration is the single source of truth for the picture. */
export const AUTUMN: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const AUTUMN_END_HOLD = 4.5;

export const AUTUMN_SECONDS = Math.ceil(
  AUTUMN[AUTUMN.length - 1].end + AUTUMN_END_HOLD,
);
export const AUTUMN_FRAMES = FPS * AUTUMN_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = AUTUMN.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
