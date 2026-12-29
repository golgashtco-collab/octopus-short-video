import type { NarrationLine } from "./timeline";

/**
 * The line in force at time t: the one being spoken, or — in the short pause
 * between two lines and after the last word — the last line that already
 * started. Nothing ever falls back to beat one in a gap.
 */
export const heldLine = (lines: readonly NarrationLine[], t: number) => {
  let current = lines[0];
  for (const line of lines) {
    if (t >= line.start) {
      current = line;
    }
  }
  return current;
};

/**
 * The beat number (1-based) in force at time t. It changes on the exact frame
 * a beat starts, so a picture keyed to it switches at the beat and nowhere
 * else: no fade out, no gap, no jump back.
 */
export const heldBeat = (lines: readonly NarrationLine[], t: number) => {
  let beat = 1;
  for (let i = 0; i < lines.length; i += 1) {
    if (t >= lines[i].start) {
      beat = i + 1;
    }
  }
  return beat;
};
