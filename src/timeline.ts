import narration from "./narration.json";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export type NarrationLine = {
  id: string;
  start: number;
  end: number;
  /** What the voice says. */
  text: string;
  /** Key words on screen: one row per line, *word* is the accent. */
  screen: string[];
};

/** The narration is the single source of truth for the picture. */
export const NARRATION: readonly NarrationLine[] = narration;

/** Time after the last word for the closing question to hang on screen. */
export const END_HOLD_SECONDS = 4.5;

export const DURATION_SECONDS = Math.ceil(
  NARRATION[NARRATION.length - 1].end + END_HOLD_SECONDS,
);
export const DURATION_IN_FRAMES = FPS * DURATION_SECONDS;

export const beat = (id: string): NarrationLine => {
  const line = NARRATION.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat: ${id}`);
  }
  return line;
};
