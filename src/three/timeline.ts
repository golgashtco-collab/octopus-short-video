import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 25: the narration is the single source of truth for the picture. */
export const THREE: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const THREE_END_HOLD = 4.5;

export const THREE_SECONDS = Math.ceil(
  THREE[THREE.length - 1].end + THREE_END_HOLD,
);
export const THREE_FRAMES = FPS * THREE_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = THREE.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
