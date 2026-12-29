import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 31: the narration is the single source of truth for the picture. */
export const YAWN: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const YAWN_END_HOLD = 4.5;

export const YAWN_SECONDS = Math.ceil(
  YAWN[YAWN.length - 1].end + YAWN_END_HOLD,
);
export const YAWN_FRAMES = FPS * YAWN_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = YAWN.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
