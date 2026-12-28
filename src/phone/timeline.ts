import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 29: the narration is the single source of truth for the picture. */
export const PHONE: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const PHONE_END_HOLD = 4.5;

export const PHONE_SECONDS = Math.ceil(
  PHONE[PHONE.length - 1].end + PHONE_END_HOLD,
);
export const PHONE_FRAMES = FPS * PHONE_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = PHONE.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
