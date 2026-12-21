import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 10: the narration is the single source of truth for the picture. */
export const METAL: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const METAL_END_HOLD = 4.5;

export const METAL_SECONDS = Math.ceil(
  METAL[METAL.length - 1].end + METAL_END_HOLD,
);
export const METAL_FRAMES = FPS * METAL_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = METAL.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
