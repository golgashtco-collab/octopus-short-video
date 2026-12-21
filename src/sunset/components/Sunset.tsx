import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, prog } from "../../lib";
import { beat } from "../timeline";

const SUN = { x: 860, y: 1150 };
const BEAM_Y = 1150;

/** Episode 12: the red sunset is the blue light scattered out of the path. */
export const Sunset: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const noon =
    prog(t, beat("04").end, beat("05").start) *
    (1 - prog(t, beat("07").end, beat("08").start));
  const reach = 0.85 - 0.6 * noon;
  const red = prog(t, beat("08").start, beat("09").end);
  const sky =
    prog(t, beat("05").start, beat("06").start) *
    (1 - 0.85 * prog(t, beat("08").start, beat("09").end));
  const dust =
    prog(t, beat("16").start, beat("16").start + 0.6) *
    (1 - prog(t, beat("18").start, beat("18").start + 0.5));
  const volcano =
    prog(t, beat("17").start, beat("17").start + 0.5) *
    (1 - prog(t, beat("19").start, beat("19").start + 0.5));
  const dump =
    prog(t, beat("13").start, beat("13").start + 0.5) *
    (1 - prog(t, beat("15").start, beat("16").start + 0.5));
  const scatterOn =
    prog(t, beat("03").start, beat("03").start + 0.6) *
    (1 - prog(t, beat("19").start, beat("19").start + 0.6));
  const density = (0.5 + 0.5 * red) * (1 + 0.4 * dust);

  const leftX = SUN.x - (SUN.x - 160) * reach;
  const beamEnd = SUN.x - 70;
  const span = Math.max(1, beamEnd - leftX);

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <rect
        x={90}
        y={560}
        width={900}
        height={280}
        rx={140}
        fill={C.teal}
        opacity={sky * 0.9}
      />

      {red > 0.01 ? (
        <circle
          cx={SUN.x}
          cy={SUN.y}
          r={300}
          fill={C.accent}
          opacity={0.12 * red}
        />
      ) : null}

      {volcano > 0.01 ? (
        <g opacity={volcano}>
          <path d="M160,1730 L300,1450 L440,1730 Z" fill={C.ink} />
          {[0, 1, 2, 3].map((i) => {
            const ph = ((t * 0.7 + i * 0.25) % 1 + 1) % 1;
            return (
              <circle
                key={i}
                cx={300 + Math.sin(t * 2 + i * 1.4) * 26}
                cy={1420 - ph * 190}
                r={16 + 10 * ph}
                fill={C.accent}
                opacity={volcano * (1 - ph * 0.7)}
              />
            );
          })}
        </g>
      ) : null}

      <circle cx={SUN.x} cy={SUN.y} r={60} fill={C.accent} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={SUN.x + Math.cos(a) * 76}
            y1={SUN.y + Math.sin(a) * 76}
            x2={SUN.x + Math.cos(a) * 104}
            y2={SUN.y + Math.sin(a) * 104}
            stroke={C.accent}
            strokeWidth={10}
            strokeLinecap="round"
          />
        );
      })}

      <line
        x1={leftX}
        y1={BEAM_Y}
        x2={beamEnd}
        y2={BEAM_Y}
        stroke={C.cream}
        strokeWidth={26}
        strokeLinecap="round"
      />
      {red > 0.01 ? (
        <line
          x1={leftX}
          y1={BEAM_Y}
          x2={beamEnd}
          y2={BEAM_Y}
          stroke={C.accent}
          strokeWidth={26}
          strokeLinecap="round"
          opacity={red}
        />
      ) : null}

      {dust > 0.01
        ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <circle
              key={`d${i}`}
              cx={leftX + (i + 0.5) * (span / 10)}
              cy={BEAM_Y + Math.sin(t * 3 + i * 1.7) * 22}
              r={8 + (i % 3) * 3}
              fill={C.ink}
              opacity={dust * 0.8}
            />
          ))
        : null}

      {scatterOn > 0.01
        ? Array.from({ length: 12 }, (_, i) => {
            const ph = ((t * 0.5 + i * 0.13) % 1 + 1) % 1;
            const x0 = leftX + 30 + i * (span / 12);
            return (
              <circle
                key={`b${i}`}
                cx={x0 - 40 * ph}
                cy={BEAM_Y - 30 - ph * 300}
                r={9}
                fill={C.teal}
                opacity={scatterOn * density * (1 - ph) * 0.95}
              />
            );
          })
        : null}

      {dump > 0.01 ? (
        <g opacity={dump}>
          {Array.from({ length: 7 }, (_, i) => {
            const a = (i / 7) * Math.PI * 2 + 0.4;
            return (
              <circle
                key={`x${i}`}
                cx={860 + Math.cos(a) * (26 + (i % 3) * 18)}
                cy={690 + Math.sin(a) * (22 + (i % 3) * 14)}
                r={11}
                fill={C.teal}
              />
            );
          })}
        </g>
      ) : null}
    </svg>
  );
};
