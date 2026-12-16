import { Easing, interpolate } from "remotion";
import type { TextTrack } from "./timeline";

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Smooth 0→1 ramp, then 1→0 before the end, so text fades in and out. */
export const window01 = (
  seconds: number,
  start: number,
  end: number,
  fade: number,
) => clamp01(Math.min((seconds - start) / fade, (end - seconds) / fade));

export const activeLine = (track: TextTrack, seconds: number) => {
  for (const [start, end, text] of track) {
    if (seconds >= start && seconds < end) {
      return { start, end, text };
    }
  }
  return null;
};

/** Fade + rise for a timed line of text. */
export const lineOpacity = (seconds: number, start: number, end: number) =>
  interpolate(seconds, [start, start + 0.35, end - 0.35, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

export const lineRise = (seconds: number, start: number) =>
  interpolate(seconds, [start, start + 0.5], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

export const smooth = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};