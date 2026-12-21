import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const CX = 540;
const LEAF =
  "M540,900 C640,980 690,1100 680,1220 C670,1320 610,1380 540,1400 C470,1380 410,1320 400,1220 C390,1100 440,980 540,900 Z";

/** The yellows and oranges that were in the leaf all summer, under the green. */
const CAROTENOIDS = [
  { x: -80, y: 130, r: 10 },
  { x: 60, y: 100, r: 12 },
  { x: -20, y: 210, r: 9 },
  { x: 110, y: 220, r: 11 },
  { x: -110, y: 280, r: 10 },
  { x: 30, y: 330, r: 12 },
  { x: 120, y: 380, r: 9 },
  { x: -70, y: 420, r: 11 },
];

/** The brand new reds, made in autumn from sugar left in the leaf. */
const REDS = [
  { x: -90, y: 170, r: 15 },
  { x: 36, y: 240, r: 19 },
  { x: -30, y: 350, r: 17 },
  { x: 96, y: 320, r: 14 },
  { x: -112, y: 410, r: 13 },
  { x: 58, y: 140, r: 12 },
];

const FALLEN = [
  { x: 236, y: 1576, a: -24 },
  { x: 312, y: 1594, a: 30 },
  { x: 768, y: 1588, a: 18 },
  { x: 842, y: 1568, a: -34 },
];

const LEAF_MARK = "M0,-70 C52,-34 66,16 48,62 C34,96 10,114 0,120 C-10,114 -34,96 -48,62 C-66,16 -52,-34 0,-70 Z";

/** Episode 11: the orange was there all along; the tree takes everything back. */
export const Leaf: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const green = 1 - prog(t, beat("04").end, beat("07").end);
  const reveal = prog(t, beat("05").start, beat("07").end);
  const reds = prog(t, beat("08").start, beat("09").end);
  const sugar = prog(t, beat("08").start, beat("09").end, easeOut);
  const back = prog(t, beat("11").start, beat("12").end);
  const cork = prog(t, beat("13").start, beat("13").start + 0.5);
  const fall = prog(t, beat("14").start, beat("14").end);
  const sun =
    prog(t, beat("15").start, beat("15").start + 0.5) *
    (1 - prog(t, beat("17").start, beat("17").start + 0.5));
  const ground = prog(t, beat("16").start, beat("16").start + 0.6);
  const dy = 190 * fall;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <line
        x1={260}
        y1={800}
        x2={820}
        y2={800}
        stroke={C.ink}
        strokeWidth={18}
        strokeLinecap="round"
      />

      {sun > 0.01 ? (
        <g opacity={sun}>
          <circle cx={200} cy={1040} r={58} fill={C.accent} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={200 + Math.cos(a) * 74}
                y1={1040 + Math.sin(a) * 74}
                x2={200 + Math.cos(a) * 102}
                y2={1040 + Math.sin(a) * 102}
                stroke={C.accent}
                strokeWidth={10}
                strokeLinecap="round"
              />
            );
          })}
          <circle cx={880} cy={1040} r={54} fill={C.cream} stroke={C.ink} strokeWidth={8} />
          <circle cx={904} cy={1024} r={46} fill={C.paper} />
        </g>
      ) : null}

      {ground > 0.01 ? (
        <rect
          x={120}
          y={1616}
          width={840}
          height={10}
          rx={5}
          fill={C.ink}
          opacity={ground * 0.25}
        />
      ) : null}

      {ground > 0.01
        ? FALLEN.map((f, i) => (
            <g
              key={i}
              opacity={ground}
              transform={`translate(${f.x} ${f.y}) rotate(${f.a}) scale(0.5)`}
            >
              <path d={LEAF_MARK} fill={C.accent} stroke={C.ink} strokeWidth={10} />
            </g>
          ))
        : null}

      <g transform={`translate(0 ${dy})`}>
        <line
          x1={540}
          y1={800}
          x2={540}
          y2={900}
          stroke={C.ink}
          strokeWidth={10}
          strokeLinecap="round"
        />

        <path d={LEAF} fill={C.accent} />
        {CAROTENOIDS.map((d, i) => (
          <circle
            key={i}
            cx={CX + d.x}
            cy={1150 + d.y}
            r={d.r}
            fill={C.cream}
            opacity={0.35 + 0.55 * reveal}
          />
        ))}

        {green > 0.01 ? <path d={LEAF} fill={C.teal} opacity={green} /> : null}

        {reds > 0.01
          ? REDS.map((d, i) => {
              const show = Math.min(1, reds * 6 - i * 0.6);
              if (show <= 0) {
                return null;
              }
              return (
                <g key={i} opacity={show}>
                  <circle
                    cx={CX + d.x}
                    cy={1150 + d.y}
                    r={d.r}
                    fill={C.ink}
                  />
                  <circle
                    cx={CX + d.x}
                    cy={1150 + d.y}
                    r={d.r + 6}
                    fill="none"
                    stroke={C.cream}
                    strokeWidth={4}
                  />
                </g>
              );
            })
          : null}

        <circle
          cx={CX}
          cy={1150 + 120}
          r={12}
          fill={C.cream}
          opacity={sugar}
        />

        {back > 0.01
          ? [0, 1, 2].map((i) => {
              const p = Math.max(0, Math.min(1, back * 1.4 - i * 0.18));
              return (
                <circle
                  key={`n${i}`}
                  cx={CX + (i - 1) * 24}
                  cy={1000 - p * 170}
                  r={10}
                  fill={C.teal}
                  opacity={back}
                />
              );
            })
          : null}

        {cork > 0.01 ? (
          <g opacity={cork}>
            <rect
              x={514}
              y={848}
              width={52}
              height={26}
              rx={10}
              fill={C.cream}
              stroke={C.ink}
              strokeWidth={6}
            />
          </g>
        ) : null}
      </g>
    </svg>
  );
};
