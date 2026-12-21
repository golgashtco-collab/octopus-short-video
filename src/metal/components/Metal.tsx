import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const CX = 540;
const CY = 1100;

/** Oxygen arriving at the surface from the air, seat by seat. */
const O2 = [
  { x: 120, y: 780, tx: 420, ty: 940 },
  { x: 960, y: 820, tx: 660, ty: 980 },
  { x: 200, y: 1480, tx: 440, ty: 1260 },
  { x: 920, y: 1440, tx: 650, ty: 1260 },
  { x: 540, y: 520, tx: 540, ty: 900 },
  { x: 300, y: 560, tx: 450, ty: 920 },
  { x: 780, y: 560, tx: 630, ty: 920 },
  { x: 120, y: 1100, tx: 390, ty: 1120 },
  { x: 960, y: 1100, tx: 690, ty: 1100 },
  { x: 540, y: 1700, tx: 540, ty: 1300 },
];

const flame = (cx: number, cy: number, s: number) =>
  `M${cx},${cy - 1.25 * s} ` +
  `C${cx + 0.55 * s},${cy - 0.45 * s} ${cx + 0.5 * s},${cy + 0.45 * s} ${cx},${cy + 0.55 * s} ` +
  `C${cx - 0.5 * s},${cy + 0.45 * s} ${cx - 0.55 * s},${cy - 0.45 * s} ${cx},${cy - 1.25 * s} Z`;

/** Episode 10: the metal is always burning, and the ash is the armour. */
export const Metal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const glow =
    prog(t, beat("01").start, beat("01").end) *
    (1 - prog(t, beat("05").start, beat("06").start));
  const arrive = prog(t, beat("02").start, beat("03").end, easeOut);
  const absorbed = 1 - prog(t, beat("03").end, beat("05").start);
  const skin = prog(t, beat("02").start + 0.1, beat("04").end);
  const hard =
    prog(t, beat("05").start, beat("05").start + 0.5) *
    (1 - prog(t, beat("12").start + 0.5, beat("13").start));
  const scratch = prog(t, beat("06").start, beat("06").start + 0.5);
  const heal = prog(t, beat("06").start + 0.4, beat("07").start);
  const cut =
    prog(t, beat("12").start, beat("12").start + 0.5) *
    (1 - prog(t, beat("12").start + 0.5, beat("13").start + 0.4));
  const coat = prog(t, beat("12").start + 0.5, beat("13").start + 0.4);
  const ruby =
    prog(t, beat("09").start, beat("09").start + 0.5) *
    (1 - prog(t, beat("10").end, beat("11").start));
  const rocket =
    prog(t, beat("10").start, beat("10").start + 0.5) *
    (1 - prog(t, beat("11").start, beat("12").start));
  const can =
    prog(t, beat("15").start, beat("15").start + 0.5) *
    (1 - prog(t, beat("16").start, beat("16").start + 0.4));
  const plane =
    prog(t, beat("16").start, beat("16").start + 0.5) *
    (1 - prog(t, beat("17").start, beat("17").start + 0.5));
  const powder =
    prog(t, beat("17").start, beat("18").start) *
    (1 - prog(t, beat("18").start, beat("18").start + 0.4));
  const weld =
    prog(t, beat("18").start, beat("18").end) *
    (1 - prog(t, beat("19").start, beat("19").start + 0.5));

  const skinW = 4 + 14 * skin - 9 * cut * (1 - coat);

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <ellipse cx={CX} cy={CY + 250} rx={190} ry={24} fill={C.ink} opacity={0.08} />

      {glow > 0.01 ? (
        <rect
          x={CX - 160}
          y={CY - 210}
          width={320}
          height={420}
          rx={48}
          fill="none"
          stroke={C.accent}
          strokeWidth={16}
          opacity={glow * (0.45 + 0.25 * Math.sin(t * 9))}
        />
      ) : null}

      <rect x={CX - 150} y={CY - 200} width={300} height={400} rx={40} fill={C.teal} />
      <rect
        x={CX - 150}
        y={CY - 200}
        width={300}
        height={400}
        rx={40}
        fill="none"
        stroke={C.cream}
        strokeWidth={skinW}
      />
      {hard > 0.01 ? (
        <rect
          x={CX - 164}
          y={CY - 214}
          width={328}
          height={428}
          rx={54}
          fill="none"
          stroke={C.ink}
          strokeWidth={8}
          strokeDasharray="4 22"
          strokeLinecap="round"
          opacity={hard * 0.7}
        />
      ) : null}

      {cut > 0.01 ? (
        <circle cx={CX + 108} cy={CY + 148} r={52} fill={C.teal} opacity={cut} />
      ) : null}

      {O2.map((o, i) => {
        const p = prog(t, beat("02").start, beat("03").end, easeOut);
        return (
          <circle
            key={i}
            cx={o.x + (o.tx - o.x) * p}
            cy={o.y + (o.ty - o.y) * p}
            r={10}
            fill={C.accent}
            opacity={arrive * absorbed}
          />
        );
      })}

      {scratch > 0.01 ? (
        <line
          x1={CX - 112}
          y1={CY - 156}
          x2={CX + 112}
          y2={CY + 156}
          stroke={C.ink}
          strokeWidth={10}
          strokeLinecap="round"
          opacity={scratch * (1 - heal)}
        />
      ) : null}

      {ruby > 0.01 ? (
        <g opacity={ruby} transform="translate(850 1560)">
          <path
            d="M0,-52 L36,-16 L0,56 L-36,-16 Z"
            fill={C.teal}
            stroke={C.ink}
            strokeWidth={8}
          />
          <path d="M-36,-16 H36" stroke={C.cream} strokeWidth={6} />
        </g>
      ) : null}

      {rocket > 0.01 ? (
        <g opacity={rocket}>
          <path d="M240,1480 L276,1548 L276,1600 L204,1600 L204,1548 Z" fill={C.ink} />
          <circle cx={240} cy={1548} r={13} fill={C.cream} />
          <path
            d={flame(240, 1660, 34 + 6 * Math.sin(t * 12))}
            fill={C.accent}
          />
        </g>
      ) : null}

      {can > 0.01 ? (
        <g opacity={can}>
          <rect
            x={760}
            y={1520}
            width={96}
            height={150}
            rx={14}
            fill={C.teal}
            stroke={C.ink}
            strokeWidth={9}
          />
          <ellipse
            cx={808}
            cy={1520}
            rx={44}
            ry={12}
            fill={C.cream}
            stroke={C.ink}
            strokeWidth={8}
          />
        </g>
      ) : null}

      {plane > 0.01 ? (
        <g opacity={plane} fill={C.ink}>
          <ellipse cx={262} cy={1560} rx={62} ry={12} />
          <path d="M250,1560 L290,1528 L300,1534 L278,1560 Z" />
          <path d="M250,1560 L290,1592 L300,1586 L278,1560 Z" />
          <path d="M214,1560 L232,1540 L242,1544 L230,1560 Z" />
          <path d="M214,1560 L232,1580 L242,1576 L230,1560 Z" />
        </g>
      ) : null}

      {powder > 0.01
        ? Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const d = (30 + (i % 3) * 22) * (0.4 + 1.8 * powder);
            return (
              <circle
                key={`p${i}`}
                cx={540 + Math.cos(a) * d}
                cy={1590 + Math.sin(a) * d * 0.5}
                r={9}
                fill={C.teal}
                opacity={powder}
              />
            );
          })
        : null}
      {powder > 0.01 ? (
        <path d={flame(540, 1672, 40)} fill={C.accent} opacity={powder} />
      ) : null}

      {weld > 0.01 ? (
        <g opacity={weld}>
          <rect x={280} y={1576} width={520} height={14} rx={7} fill={C.ink} />
          <rect x={280} y={1620} width={520} height={14} rx={7} fill={C.ink} />
          <circle cx={540} cy={1605} r={16 + 10 * Math.sin(t * 14)} fill={C.accent} />
          {[0, 1, 2].map((i) => (
            <circle
              key={`s${i}`}
              cx={540 + (i - 1) * 44}
              cy={1605 - 26 - i * 10}
              r={6}
              fill={C.accent}
              opacity={0.8 * weld}
            />
          ))}
        </g>
      ) : null}
    </svg>
  );
};
