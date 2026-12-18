import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 4: the narration is the single source of truth for the picture. */
export const ICE: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const ICE_END_HOLD = 4.5;

export const ICE_SECONDS = Math.ceil(
  ICE[ICE.length - 1].end + ICE_END_HOLD,
);
export const ICE_FRAMES = FPS * ICE_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = ICE.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
