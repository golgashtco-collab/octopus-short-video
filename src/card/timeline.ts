import { FPS, type NarrationLine } from "../timeline";
import narration from "./narration.json";

/** Episode 28: the narration is the single source of truth for the picture. */
export const CARD: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const CARD_END_HOLD = 4.5;

export const CARD_SECONDS = Math.ceil(
  CARD[CARD.length - 1].end + CARD_END_HOLD,
);
export const CARD_FRAMES = FPS * CARD_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = CARD.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
