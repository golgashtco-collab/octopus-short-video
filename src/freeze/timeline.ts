import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 14: the narration is the single source of truth for the picture. */
export const FREEZE: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const FREEZE_END_HOLD = 4.5;

export const FREEZE_SECONDS = Math.ceil(
  FREEZE[FREEZE.length - 1].end + FREEZE_END_HOLD,
);
export const FREEZE_FRAMES = FPS * FREEZE_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = FREEZE.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
