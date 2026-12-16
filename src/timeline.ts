import narration from "./narration.json";

export const FPS = 30;
export const DURATION_SECONDS = 60;
export const DURATION_IN_FRAMES = FPS * DURATION_SECONDS;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export type TextTrack = readonly (readonly [number, number, string])[];

export type NarrationLine = {
  id: string;
  start: number;
  end: number;
  text: string;
};

/** The narration is the single source of truth for the timed captions. */
export const NARRATION: readonly NarrationLine[] = narration;

const track = (lines: readonly NarrationLine[]): TextTrack =>
  lines.map((line) => [line.start, line.end, line.text] as const);

export const HOOK: TextTrack = track(NARRATION.slice(0, 2));
export const CAPTIONS: TextTrack = track(NARRATION.slice(2));

export const TAGS: TextTrack = [
  [24.9, 36.0, "NO INTERNAL MAP"],
  [36.1, 41.0, "ARMS KEEP MOVING"],
  [46, 52, "BRAIN VS ARMS"],
];
