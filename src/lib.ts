import { Easing, interpolate } from "remotion";
import type { NarrationLine } from "./timeline";

/** One ground, one ink, one accent that means "this is the point". */
export const C = {
  paper: "#F1EBDD",
  ink: "#15130F",
  accent: "#E14A2B",
  teal: "#0F6F72",
  cream: "#F7F2E6",
};

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIn = Easing.bezier(0.6, 0, 0.9, 0.35);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

/** 0 -> 1 between t0 and t1 seconds. Linear is only for the camera and grain. */
export const prog = (t: number, t0: number, t1: number, easing = easeOut) =>
  interpolate(t, [t0, t1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Stable pseudo random in [0, 1), so every frame renders the same. */
export const rand = (n: number) => {
  const x = Math.sin(n * 12.9898 + 4.1414) * 43758.5453;
  return x - Math.floor(x);
};

export const activeLine = (lines: readonly NarrationLine[], t: number) => {
  for (const line of lines) {
    if (t >= line.start && t < line.end) {
      return line;
    }
  }
  return null;
};

export type Word = { text: string; accent: boolean };

/** "HAVE A BODY *MAP*" -> HAVE, A, BODY, MAP (accent). */
export const parseRow = (row: string): Word[] => {
  const words: Word[] = [];
  let accent = false;
  for (const raw of row.trim().split(/\s+/)) {
    if (raw.startsWith("*")) {
      accent = true;
    }
    const text = raw.replace(/\*/g, "");
    if (text.length > 0) {
      words.push({ text, accent });
    }
    if (raw.endsWith("*")) {
      accent = false;
    }
  }
  return words;
};
