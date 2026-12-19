import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 5: the narration is the single source of truth for the picture. */
export const WRINKLE: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const WRINKLE_END_HOLD = 4.5;

export const WRINKLE_SECONDS = Math.ceil(
  WRINKLE[WRINKLE.length - 1].end + WRINKLE_END_HOLD,
);
export const WRINKLE_FRAMES = FPS * WRINKLE_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = WRINKLE.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
