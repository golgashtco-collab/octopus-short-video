import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { activeLine, C, easeIn, easeOut, parseRow, prog } from "../lib";
import type { NarrationLine } from "../timeline";
import {
  CHAPTER_SLEEP_TITLES,
  chapterSleepOf,
  SLEEP_LONG,
  SLEEP_SECONDS,
} from "./timeline";

/** The same landscape paper and the same slow camera as the first long film. */
export { PaperLong, CameraLong } from "../long/frames";

/** Chapter label, progress bar and kinetic key words for the night film. */
export const KineticSleep: React.FC<{ lines: readonly NarrationLine[] }> = ({
  lines,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const line = activeLine(lines, t);
  const progress = Math.min(1, t / SLEEP_SECONDS);
  const chapter = line ? chapterSleepOf(line.id) : 1;

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 64,
          fontFamily:
            "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif",
          fontSize: 40,
          letterSpacing: "0.04em",
          color: C.ink,
          opacity: 0.85,
        }}
      >
        <span style={{ color: C.accent }}>
          {chapter < 10 ? `0${chapter}` : chapter}
        </span>
        {` / 12  —  ${CHAPTER_SLEEP_TITLES[chapter - 1]}`}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          height: 8,
          width: 1920 * progress,
          background: C.accent,
        }}
      />
      {line ? (
        <SleepLines key={line.id} line={line} t={t} />
      ) : null}
    </>
  );
};

const SleepLines: React.FC<{ line: NarrationLine; t: number }> = ({
  line,
  t,
}) => {
  const rows = line.screen.map(parseRow);
  const longest = Math.max(
    ...rows.map((row) => row.reduce((n, w) => n + w.text.length + 1, -1)),
  );
  const fontSize = Math.min(150, Math.floor(900 / (0.55 * longest)));
  const isFirst = line.id === SLEEP_LONG[0].id;
  const isLast = line.id === SLEEP_LONG[SLEEP_LONG.length - 1].id;
  const exit = isLast ? 0 : prog(t, line.end - 0.3, line.end, easeIn);
  const lead = isFirst ? -1 : 0.04;

  let index = 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        top: 190,
        width: 900,
        fontFamily:
          "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif",
        fontSize,
        lineHeight: 0.95,
        letterSpacing: "-0.02em",
        textTransform: "uppercase",
        color: C.ink,
        opacity: 1 - exit,
        translate: `0px ${-40 * exit}px`,
      }}
    >
      {rows.map((row, r) => (
        <div
          key={`${line.id}-${r}`}
          style={{
            whiteSpace: "nowrap",
            overflow: "hidden",
            paddingTop: "0.1em",
            paddingBottom: "0.05em",
          }}
        >
          {row.map((word, w) => {
            const at = line.start + lead + index * 0.09;
            index += 1;
            const p = prog(t, at, at + 0.55, easeOut);
            return (
              <span
                key={`${r}-${w}`}
                style={{
                  display: "inline-block",
                  color: word.accent ? C.accent : C.ink,
                  translate: `0px ${(1 - p) * 115}%`,
                  rotate: `${(1 - p) * 4}deg`,
                }}
              >
                {word.text}
                {w < row.length - 1 ? "\u00A0" : null}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
