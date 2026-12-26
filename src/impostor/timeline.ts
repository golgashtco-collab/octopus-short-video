import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 26: the narration is the single source of truth for the picture. */
export const IMPOSTOR: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const IMPOSTOR_END_HOLD = 4.5;

export const IMPOSTOR_SECONDS = Math.ceil(
  IMPOSTOR[IMPOSTOR.length - 1].end + IMPOSTOR_END_HOLD,
);
export const IMPOSTOR_FRAMES = FPS * IMPOSTOR_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = IMPOSTOR.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
