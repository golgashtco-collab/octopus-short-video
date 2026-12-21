import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const CX = 540;
const CY = 1080;

/** The water inside the crumb; it walks out to the crust as the bread stales. */
const WATER = [
  { x: -64, y: -96 },
  { x: 14, y: -44 },
  { x: -36, y: 24 },
  { x: 70, y: 56 },
  { x: -56, y: 112 },
  { x: 48, y: -124 },
];

/** The starch molecules, locked into crystals. */
const CRYSTALS = [
  { x: -72, y: -104, a: 24 },
  { x: 24, y: -88, a: 78 },
  { x: -28, y: -22, a: 130 },
  { x: 78, y: 12, a: 52 },
  { x: -82, y: 46, a: 96 },
  { x: 4, y: 66, a: 16 },
  { x: 58, y: 104, a: 118 },
  { x: -48, y: 120, a: 150 },
];

const FROST = [
  { x: CX - 280, y: CY - 200 },
  { x: CX + 290, y: CY - 60 },
  { x: CX - 290, y: CY + 160 },
  { x: CX + 230, y: CY + 230 },
];

const flame = (cx: number, cy: number, s: number) =>
  `M${cx},${cy - 1.25 * s} ` +
  `C${cx + 0.55 * s},${cy - 0.45 * s} ${cx + 0.5 * s},${cy + 0.45 * s} ${cx},${cy + 0.55 * s} ` +
  `C${cx - 0.5 * s},${cy + 0.45 * s} ${cx - 0.55 * s},${cy - 0.45 * s} ${cx},${cy - 1.25 * s} Z`;

/** Episode 9: stale bread is not dry, it is rearranged, and warmth puts it back. */
export const Bread: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const move = prog(t, beat("03").start, beat("04").end);
  const water = 1 - prog(t, beat("04").end, beat("05").end);
  const crystals = Math.max(
    prog(t, beat("05").start, beat("06").end) *
      (1 - prog(t, beat("08").end, beat("09").start)),
    prog(t, beat("15").start, beat("15").end) *
      (1 - prog(t, beat("19").start, beat("19").end)),
  );
  const toast =
    prog(t, beat("08").start, beat("09").start) *
    (1 - prog(t, beat("15").start, beat("16").start));
  const flameOn =
    prog(t, beat("08").start, beat("08").start + 0.6) *
    (1 - prog(t, beat("10").end, beat("11").start));
  const frost =
    prog(t, beat("16").start, beat("16").start + 0.4) *
    (1 - prog(t, beat("17").start, beat("17").start + 0.5));
  const noWater =
    prog(t, beat("12").start, beat("12").start + 0.5) *
    (1 - prog(t, beat("12").end, beat("13").start));
  const feed =
    prog(t, beat("17").start, beat("17").start + 0.6) *
    (1 - prog(t, beat("19").start + 0.3, beat("19").start + 0.8));

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <ellipse cx={CX} cy={CY + 230} rx={190} ry={24} fill={C.ink} opacity={0.08} />

      <rect x={CX - 150} y={CY - 180} width={300} height={360} rx={88} fill={C.ink} />
      <rect
        x={CX - 122}
        y={CY - 152}
        width={244}
        height={304}
        rx={62}
        fill={C.cream}
      />

      {WATER.map((w, i) => {
        const x = CX + w.x + (Math.sign(w.x) * 152 - w.x) * move;
        const y = CY + w.y + (Math.sign(w.y) * 200 - w.y) * move;
        return (
          <circle
            key={`w${i}`}
            cx={x}
            cy={y}
            r={11}
            fill={C.teal}
            opacity={water * 0.95}
          />
        );
      })}

      {CRYSTALS.map((c, i) => (
        <g
          key={`c${i}`}
          transform={`translate(${CX + c.x} ${CY + c.y}) rotate(${c.a})`}
          stroke={C.ink}
          strokeWidth={7}
          strokeLinecap="round"
          opacity={crystals * 0.85}
        >
          <line x1={-18} y1={-8} x2={18} y2={-8} />
          <line x1={-18} y1={8} x2={18} y2={8} />
        </g>
      ))}

      {toast > 0.01 ? (
        <rect
          x={CX - 150}
          y={CY - 180}
          width={300}
          height={360}
          rx={88}
          fill={C.accent}
          opacity={0.2 * toast}
        />
      ) : null}

      {flameOn > 0.01
        ? [0, 1, 2].map((i) => (
            <path
              key={`f${i}`}
              d={flame(
                CX + (i - 1) * 170,
                CY + 270 - 14 * Math.sin(t * 8 + i),
                60 + 8 * flameOn,
              )}
              fill={C.accent}
              opacity={flameOn}
            />
          ))
        : null}

      {frost > 0.01
        ? FROST.map((f, i) => (
            <g
              key={`fr${i}`}
              opacity={frost}
              stroke={C.teal}
              strokeWidth={7}
              strokeLinecap="round"
              transform={`rotate(${t * 30 + i * 40} ${f.x} ${f.y})`}
            >
              <line x1={f.x - 26} y1={f.y} x2={f.x + 26} y2={f.y} />
              <line x1={f.x} y1={f.y - 26} x2={f.x} y2={f.y + 26} />
              <line x1={f.x - 18} y1={f.y - 18} x2={f.x + 18} y2={f.y + 18} />
              <line x1={f.x - 18} y1={f.y + 18} x2={f.x + 18} y2={f.y - 18} />
            </g>
          ))
        : null}

      {noWater > 0.01
        ? [0, 1, 2].map((i) => {
            const p = prog(t, beat("12").start, beat("12").start + 0.6, easeOut);
            return (
              <circle
                key={`n${i}`}
                cx={CX + (i - 1) * 76}
                cy={CY - 300 + 120 * p}
                r={11}
                fill={C.teal}
                opacity={noWater * (1 - 0.7 * p)}
              />
            );
          })
        : null}

      {feed > 0.01 ? (
        <g opacity={feed}>
          <path d="M190,1580 h130 a65,65 0 0 1 -130,0 Z" fill={C.ink} />
          <g stroke={C.ink} strokeWidth={8} strokeLinecap="round">
            <line x1={222} y1={1556} x2={222} y2={1506} />
            <line x1={255} y1={1556} x2={255} y2={1496} />
            <line x1={288} y1={1556} x2={288} y2={1506} />
          </g>
          <path d="M470,1600 q70,-104 140,0 Z" fill={C.ink} />
          <ellipse cx={540} cy={1572} rx={28} ry={14} fill={C.cream} />
          <rect x={780} y={1530} width={140} height={110} rx={30} fill={C.ink} />
          <rect x={796} y={1546} width={108} height={78} rx={20} fill={C.cream} />
        </g>
      ) : null}
    </svg>
  );
};
