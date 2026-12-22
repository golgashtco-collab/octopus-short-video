import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const CX = 540;

/** A few cold spots hitting the palate as the ice cream goes down. */
const COLD = [
  { x: -70, y: 0, s: 9 },
  { x: -20, y: 14, s: 11 },
  { x: 34, y: 6, s: 10 },
  { x: 78, y: 18, s: 9 },
  { x: 4, y: 26, s: 12 },
  { x: -52, y: 32, s: 10 },
];

/** Episode 14: a small cold bite that the brain reads in the forehead. */
export const BrainFreeze: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const tight =
    prog(t, beat("03").start, beat("03").end) *
    (1 - prog(t, beat("04").start, beat("04").end));
  const open = prog(t, beat("04").start, beat("04").end);
  const nerve =
    prog(t, beat("05").start, beat("05").start + 0.5) *
    (1 - prog(t, beat("16").start, beat("16").start + 0.6));
  const read =
    prog(t, beat("08").start, beat("08").start + 0.5) *
    (1 - prog(t, beat("10").start, beat("10").start + 0.5));
  const tongue =
    prog(t, beat("11").start, beat("12").start) *
    (1 - prog(t, beat("15").start, beat("16").start));
  const warm =
    prog(t, beat("13").start, beat("13").start + 0.5) *
    (1 - prog(t, beat("14").start, beat("14").start + 0.5));
  const slowly =
    prog(t, beat("14").start, beat("14").start + 0.5) *
    (1 - prog(t, beat("15").start, beat("16").start));
  const bars = prog(t, beat("15").start, beat("15").end);
  const child =
    prog(t, beat("17").start, beat("17").start + 0.5) *
    (1 - prog(t, beat("19").start, beat("19").start + 0.5));
  const cat = prog(t, beat("19").start, beat("19").start + 0.4);
  const iced =
    prog(t, beat("18").start, beat("18").start + 0.5) *
    (1 - prog(t, beat("19").start, beat("19").start + 0.5));

  const reach = 70 - 18 * tight + 60 * open;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      {/* the forehead, where the pain is read */}
      <path
        d="M320,780 Q540,660 760,780"
        fill="none"
        stroke={C.ink}
        strokeWidth={26}
        strokeLinecap="round"
        opacity={0.85}
      />

      {/* the trigeminal nerve */}
      <path
        d="M540,1040 C470,950 610,860 540,780"
        fill="none"
        stroke={C.accent}
        strokeWidth={10}
        strokeLinecap="round"
        strokeDasharray="20 18"
        strokeDashoffset={-t * 90}
        opacity={nerve * 0.9}
      />

      {/* pain read at the forehead */}
      {read > 0.01
        ? [0, 1, 2].map((i) => {
            const ph = ((t * 0.8 + i * 0.3) % 1 + 1) % 1;
            return (
              <circle
                key={i}
                cx={CX + (i - 1) * 88}
                cy={700 - ph * 20}
                r={14}
                fill={C.accent}
                opacity={read * (1 - ph * 0.7)}
              />
            );
          })
        : null}

      {iced > 0.01
        ? [0, 1, 2, 3].map((i) => (
            <circle
              key={`i${i}`}
              cx={360 + i * 46}
              cy={720 - i * 14}
              r={12}
              fill={C.teal}
              opacity={iced * 0.9}
            />
          ))
        : null}

      {/* the palate */}
      <path
        d="M320,1120 Q540,1000 760,1120"
        fill="none"
        stroke={C.ink}
        strokeWidth={30}
        strokeLinecap="round"
      />

      <line
        x1={CX - reach}
        y1={1046}
        x2={CX - reach}
        y2={1130}
        stroke={C.accent}
        strokeWidth={12}
        strokeLinecap="round"
      />
      <line
        x1={CX + reach}
        y1={1046}
        x2={CX + reach}
        y2={1130}
        stroke={C.accent}
        strokeWidth={12}
        strokeLinecap="round"
      />

      {COLD.map((d, i) => {
        const rise = prog(
          t,
          beat("02").start + i * 0.1,
          beat("03").end,
          easeOut,
        );
        if (rise <= 0.01) {
          return null;
        }
        return (
          <circle
            key={i}
            cx={CX + d.x}
            cy={1240 + d.y - rise * 110}
            r={d.s}
            fill={C.teal}
            opacity={rise * 0.95}
          />
        );
      })}

      {/* the ice cream: cold on the palate */}
      <circle
        cx={CX}
        cy={1270}
        r={100}
        fill={C.cream}
        stroke={C.ink}
        strokeWidth={10}
      />
      <path d="M450,1350 L630,1350 L540,1620 Z" fill={C.accent} />

      {/* the tongue pressing up on the palate */}
      {tongue > 0.01
        ? Array.from({ length: 6 }, (_, i) => {
            const h = (i - 2.5) * 40;
            return (
              <circle
                key={`w${i}`}
                cx={CX + h}
                cy={1054 - 12 * Math.sin(t * 6 + i)}
                r={11}
                fill={C.accent}
                opacity={warm * 0.95}
              />
            );
          })
        : null}

      {slowly > 0.01
        ? Array.from({ length: 4 }, (_, i) => (
            <circle
              key={`s${i}`}
              cx={CX - 30 + i * 20}
              cy={1020 - 14 * i}
              r={8}
              fill={C.teal}
              opacity={slowly * 0.8}
            />
          ))
        : null}

      {tongue > 0.01
        ? [
            <path
              key="t"
              d={`M486,${1530 - 90 * tongue} C486,${1340 - 90 * tongue} 594,${1340 - 90 * tongue} 594,${1530 - 90 * tongue} Z`}
              fill={C.cream}
              stroke={C.ink}
              strokeWidth={8}
              opacity={Math.min(1, tongue * 1.4)}
            />,
          ]
        : null}

      {bars > 0.01 ? (
        <g opacity={bars}>
          <rect
            x={170}
            y={1800 - 230 * bars}
            width={66}
            height={230 * bars}
            rx={10}
            fill={C.accent}
          />
          <rect
            x={260}
            y={1800 - 100 * bars}
            width={66}
            height={100 * bars}
            rx={10}
            fill={C.teal}
          />
          <text
            x={203}
            y={1860}
            textAnchor="middle"
            fontFamily="Anton, Impact, sans-serif"
            fontSize={30}
            fill={C.ink}
          >
            27%
          </text>
          <text
            x={293}
            y={1860}
            textAnchor="middle"
            fontFamily="Anton, Impact, sans-serif"
            fontSize={30}
            fill={C.ink}
          >
            12%
          </text>
        </g>
      ) : null}

      {child > 0.01 ? (
        <g opacity={child}>
          <circle cx={450} cy={1746} r={54} fill={C.accent} />
          <circle cx={590} cy={1712} r={88} fill={C.ink} />
        </g>
      ) : null}

      {cat > 0.01 ? (
        <g opacity={cat}>
          <path d="M700,1760 L700,1700 L748,1734 Z" fill={C.ink} />
          <path d="M800,1760 L800,1700 L752,1734 Z" fill={C.ink} />
          <circle cx={750} cy={1778} r={58} fill={C.ink} />
        </g>
      ) : null}
    </svg>
  );
};
