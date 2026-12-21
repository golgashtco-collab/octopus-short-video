import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../../lib";
import { SLEEP_SECONDS } from "../timeline";

const LANES = ["AWAKE", "REM", "N1", "N2", "N3"];
const LANE_Y = [260, 390, 520, 650, 780];
const TOP_Y = 200;
const BOTTOM_Y = 830;
const X0 = 1176;
const X1 = 1844;
const W = X1 - X0;
const NIGHT_MINUTES = 480;

type Seg = { lane: number; mins: number };

/** Five cycles of ninety-six minutes: deep sleep first, REM last. */
const CYCLES: readonly (readonly Seg[])[] = [
  [
    { lane: 0, mins: 5 },
    { lane: 2, mins: 5 },
    { lane: 3, mins: 31 },
    { lane: 4, mins: 40 },
    { lane: 3, mins: 10 },
    { lane: 1, mins: 5 },
  ],
  [
    { lane: 0, mins: 2 },
    { lane: 2, mins: 4 },
    { lane: 3, mins: 33 },
    { lane: 4, mins: 30 },
    { lane: 3, mins: 12 },
    { lane: 1, mins: 15 },
  ],
  [
    { lane: 0, mins: 2 },
    { lane: 2, mins: 4 },
    { lane: 3, mins: 35 },
    { lane: 4, mins: 20 },
    { lane: 3, mins: 15 },
    { lane: 1, mins: 20 },
  ],
  [
    { lane: 0, mins: 2 },
    { lane: 2, mins: 4 },
    { lane: 3, mins: 36 },
    { lane: 4, mins: 12 },
    { lane: 3, mins: 18 },
    { lane: 1, mins: 24 },
  ],
  [
    { lane: 0, mins: 2 },
    { lane: 2, mins: 4 },
    { lane: 3, mins: 34 },
    { lane: 4, mins: 6 },
    { lane: 3, mins: 20 },
    { lane: 1, mins: 30 },
  ],
];

const laneAt = (minute: number): number => {
  let left = Math.max(0, Math.min(NIGHT_MINUTES, minute));
  for (const cycle of CYCLES) {
    for (const seg of cycle) {
      if (left < seg.mins) {
        return seg.lane;
      }
      left -= seg.mins;
    }
  }
  return 0;
};

/** The stretches of REM the trace crosses, so they can sit under it. */
const REM_RUNS: readonly { from: number; to: number }[] = (() => {
  const runs: { from: number; to: number }[] = [];
  let start: number | null = null;
  for (let m = 0; m <= NIGHT_MINUTES; m += 1) {
    const rem = laneAt(m) === 1;
    if (rem && start === null) {
      start = m;
    }
    if (!rem && start !== null) {
      runs.push({ from: start, to: m });
      start = null;
    }
  }
  return runs;
})();

const HOURS = ["23:00", "01:00", "03:00", "05:00", "07:00"];

/** Episode 13: one night of sleep, drawn as the stages it moves through. */
export const SleepStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const u = Math.max(0, Math.min(1, t / SLEEP_SECONDS));
  const nightMinute = u * NIGHT_MINUTES;
  const lane = laneAt(nightMinute);
  const headX = X0 + u * W;

  const pts: [number, number][] = [];
  for (let m = 0; m <= nightMinute; m += 1) {
    pts.push([X0 + (m / NIGHT_MINUTES) * W, LANE_Y[laneAt(m)]]);
  }
  pts.push([headX, LANE_Y[lane]]);
  const d = pts
    .map(
      ([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`,
    )
    .join(" ");

  return (
    <svg
      viewBox="0 0 1920 1080"
      width={1920}
      height={1080}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <rect
        x={X0 - 30}
        y={TOP_Y}
        width={W + 60}
        height={BOTTOM_Y - TOP_Y}
        rx={24}
        fill={C.ink}
        opacity={0.04}
      />

      {LANE_Y.map((y, i) => (
        <line
          key={`g${i}`}
          x1={X0 - 20}
          y1={y}
          x2={X1 + 20}
          y2={y}
          stroke={C.ink}
          strokeWidth={3}
          opacity={0.12}
        />
      ))}

      {LANES.map((name, i) => (
        <text
          key={name}
          x={1092}
          y={LANE_Y[i] + 10}
          fontFamily="Anton, Impact, sans-serif"
          fontSize={28}
          letterSpacing={1}
          fill={i === 1 ? C.accent : C.ink}
          opacity={i === 1 ? 0.95 : 0.7}
        >
          {name}
        </text>
      ))}

      {REM_RUNS.map((r, i) => {
        const o = Math.min(1, Math.max(0, (nightMinute - r.from) / 4));
        if (o <= 0) {
          return null;
        }
        return (
          <rect
            key={`r${i}`}
            x={X0 + (r.from / NIGHT_MINUTES) * W}
            y={LANE_Y[1] - 15}
            width={((r.to - r.from) / NIGHT_MINUTES) * W}
            height={30}
            rx={8}
            fill={C.accent}
            opacity={0.3 * o}
          />
        );
      })}

      <path
        d={d}
        fill="none"
        stroke={C.ink}
        strokeWidth={8}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      <circle
        cx={headX}
        cy={LANE_Y[lane]}
        r={17}
        fill={C.accent}
        stroke={C.cream}
        strokeWidth={6}
      />

      <line
        x1={X0}
        y1={BOTTOM_Y + 20}
        x2={X1}
        y2={BOTTOM_Y + 20}
        stroke={C.ink}
        strokeWidth={4}
        opacity={0.35}
      />

      {HOURS.map((h, i) => (
        <text
          key={h}
          x={X0 + (i / 4) * W}
          y={BOTTOM_Y + 70}
          textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"}
          fontFamily="Anton, Impact, sans-serif"
          fontSize={30}
          fill={C.ink}
          opacity={0.6}
        >
          {h}
        </text>
      ))}
    </svg>
  );
};
