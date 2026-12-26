import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

const LEFT = 110;
const RIGHT = 970;
const TOP = 1070;
const DEEP = 1320;
const CYCLES = 4;

/** One sleep cycle, drawn as a step down into deep sleep and back up. */
const cyclePoints = (i: number) => {
  const w = (RIGHT - LEFT) / CYCLES;
  const x0 = LEFT + i * w;
  return [
    [x0, TOP],
    [x0 + w * 0.18, TOP],
    [x0 + w * 0.34, DEEP],
    [x0 + w * 0.6, DEEP],
    [x0 + w * 0.78, TOP],
    [x0 + w, TOP],
  ]
    .map(([x, y]) => `${x.toFixed(0)},${y}`)
    .join(" ");
};

/**
 * Episode 25: three in the morning. Sleep runs in ninety-minute cycles, and
 * the only thing turned into a disorder is the clock on the table.
 */
export const Three: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const graph =
    prog(t, beat("03").start, beat("03").start + 0.5, easeOut) *
    (1 - prog(t, beat("09").start, beat("09").start + 0.4));
  const gap = prog(t, beat("05").start, beat("05").start + 0.5, easeOut);

  const clock =
    prog(t, beat("09").start, beat("09").start + 0.4, easeOut);
  const dim = prog(t, beat("17").start, beat("17").start + 0.6, easeOut);
  const name = prog(t, beat("15").start, beat("15").start + 0.5, easeOut);

  const cx = 540;
  const cy = 1200;
  const r = 190;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      {/* 03 to 08: four cycles, ninety minutes each */}
      {graph > 0.01 ? (
        <g opacity={graph}>
          {Array.from({ length: CYCLES }, (_, i) => (
            <polyline
              key={`c${i}`}
              points={cyclePoints(i)}
              fill="none"
              stroke={C.ink}
              strokeWidth={8}
              strokeLinejoin="round"
              opacity={0.8}
            />
          ))}
          <text
            x={(LEFT + RIGHT) / 2}
            y={TOP - 46}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={40}
            letterSpacing={2}
            fill={C.ink}
            opacity={0.55}
          >
            ABOUT 90 MINUTES
          </text>
          {/* the gap at three in the morning */}
          <circle
            cx={LEFT + ((RIGHT - LEFT) / CYCLES) * 2.5}
            cy={TOP}
            r={34 + 6 * Math.sin(t * 4)}
            fill="none"
            stroke={C.accent}
            strokeWidth={5}
            opacity={gap}
          />
          <circle
            cx={LEFT + ((RIGHT - LEFT) / CYCLES) * 2.5}
            cy={TOP}
            r={16}
            fill={C.accent}
            opacity={gap}
          />
          <text
            x={LEFT + ((RIGHT - LEFT) / CYCLES) * 2.5}
            y={TOP + 78}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={44}
            letterSpacing={2}
            fill={C.accent}
            opacity={gap}
          >
            3:00
          </text>
          <text
            x={LEFT + ((RIGHT - LEFT) / CYCLES) * 2.5}
            y={DEEP + 120}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={30}
            letterSpacing={1.6}
            fill={C.ink}
            opacity={0.45}
          >
            THE END OF A CYCLE
          </text>
        </g>
      ) : null}

      {/* 09 to the end: the clock, and the habit of watching it */}
      {clock > 0.01 ? (
        <g opacity={clock * (1 - 0.72 * dim)}>
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill={C.ink}
            fillOpacity={0.04}
            stroke={C.ink}
            strokeWidth={10}
          />
          {[0, 90, 180, 270].map((deg) => (
            <line
              key={`h${deg}`}
              x1={cx}
              y1={cy - r + 22}
              x2={cx}
              y2={cy - r + 48}
              stroke={C.ink}
              strokeWidth={8}
              opacity={0.6}
              transform={`rotate(${deg} ${cx} ${cy})`}
            />
          ))}
          {/* hour hand at three, minute hand at twelve */}
          <line
            x1={cx}
            y1={cy}
            x2={cx + r * 0.52}
            y2={cy + r * 0.06}
            stroke={C.accent}
            strokeWidth={12}
            strokeLinecap="round"
          />
          <line
            x1={cx}
            y1={cy}
            x2={cx}
            y2={cy - r * 0.74}
            stroke={C.ink}
            strokeWidth={8}
            strokeLinecap="round"
          />
          <circle cx={cx} cy={cy} r={14} fill={C.ink} />
          <text
            x={cx}
            y={cy + r + 130}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={150}
            letterSpacing={-2}
            fill={C.accent}
          >
            3:00
          </text>
        </g>
      ) : null}

      {/* the name of it */}
      {name > 0.01 ? (
        <text
          x={cx}
          y={cy + r + 200}
          textAnchor="middle"
          fontFamily={ANTON}
          fontSize={40}
          letterSpacing={1.6}
          fill={C.ink}
          opacity={name * 0.75}
        >
          SLEEP MAINTENANCE INSOMNIA
        </text>
      ) : null}

      {/* 17 to the end: turned away */}
      {dim > 0.01 ? (
        <text
          x={cx}
          y={cy + r + 200}
          textAnchor="middle"
          fontFamily={ANTON}
          fontSize={44}
          letterSpacing={1.6}
          fill={C.accent}
          opacity={dim}
        >
          TURN IT OVER
        </text>
      ) : null}
    </svg>
  );
};
