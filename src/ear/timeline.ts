import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 32: the narration is the single source of truth for the picture. */
export const EAR: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const EAR_END_HOLD = 4.5;

export const EAR_SECONDS = Math.ceil(EAR[EAR.length - 1].end + EAR_END_HOLD);
export const EAR_FRAMES = FPS * EAR_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = EAR.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
