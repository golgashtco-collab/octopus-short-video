import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, prog } from "../../lib";
import { beat } from "../timeline";

const CX = 540;
const CY = 1230;
const EYES = [
  { x: 410, y: 800 },
  { x: 670, y: 800 },
];
const FROST = [
  { x: CX - 320, y: CY - 190 },
  { x: CX + 320, y: CY - 70 },
  { x: CX - 300, y: CY + 130 },
  { x: CX + 300, y: CY + 200 },
];

const drop = (cx: number, cy: number, s: number) =>
  `M${cx},${cy - 1.15 * s} ` +
  `C${cx + 0.5 * s},${cy - 0.45 * s} ${cx + 0.82 * s},${cy - 0.06 * s} ${cx + 0.82 * s},${cy + 0.3 * s} ` +
  `A${0.82 * s},${0.82 * s} 0 0 1 ${cx - 0.82 * s},${cy + 0.3 * s} ` +
  `C${cx - 0.82 * s},${cy - 0.06 * s} ${cx - 0.5 * s},${cy - 0.45 * s} ${cx},${cy - 1.15 * s} Z`;

const flame = (cx: number, cy: number, s: number) =>
  `M${cx},${cy - 1.25 * s} ` +
  `C${cx + 0.55 * s},${cy - 0.45 * s} ${cx + 0.5 * s},${cy + 0.45 * s} ${cx},${cy + 0.55 * s} ` +
  `C${cx - 0.5 * s},${cy + 0.45 * s} ${cx - 0.55 * s},${cy - 0.45 * s} ${cx},${cy - 1.25 * s} Z`;

const OnionBody: React.FC = () => (
  <g>
    <ellipse cx={CX} cy={CY} rx={200} ry={215} fill={C.ink} />
    <ellipse cx={CX} cy={CY} rx={158} ry={172} fill={C.cream} />
    {[118, 80, 44].map((r) => (
      <ellipse
        key={r}
        cx={CX}
        cy={CY}
        rx={r}
        ry={r * 1.09}
        fill="none"
        stroke={C.ink}
        strokeWidth={7}
        opacity={0.5}
      />
    ))}
    <ellipse cx={CX} cy={CY} rx={22} ry={26} fill={C.teal} />
  </g>
);

/** Episode 8: a cut onion, its tear gas, and the eyes it is aimed at. */
export const Onion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const cut = prog(t, beat("04").start, beat("04").start + 0.45);
  const gap = 24 * cut;
  const gas =
    prog(t, beat("04").start + 0.15, beat("05").start) *
    (1 - prog(t, beat("09").start, beat("09").end));
  const shield =
    prog(t, beat("11").start + 0.2, beat("12").start) *
    (1 - prog(t, beat("15").start, beat("15").start + 0.6));
  const shieldR = 300 + 40 * prog(t, beat("11").start, beat("14").end);
  const nerves =
    prog(t, beat("08").start, beat("08").start + 0.5) *
    (1 - prog(t, beat("09").start, beat("09").start + 0.5));
  const tears =
    prog(t, beat("09").start, beat("09").start + 0.4) *
    (1 - prog(t, beat("09").end, beat("10").start));
  const calm =
    prog(t, beat("18").start, beat("18").start + 0.5) *
    (1 - prog(t, beat("19").start, beat("19").start + 0.6));
  const frost =
    prog(t, beat("15").start, beat("15").start + 0.5) *
    (1 - prog(t, beat("17").start, beat("17").start + 0.5));
  const water =
    prog(t, beat("16").start, beat("16").start + 0.7) *
    (1 - prog(t, beat("17").start, beat("17").start + 0.5));
  const cook =
    prog(t, beat("17").start, beat("17").start + 0.5) *
    (1 - prog(t, beat("18").start, beat("18").start + 0.5));
  const eyesIn = prog(t, beat("01").start, beat("01").start + 0.6);

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <defs>
        <clipPath id="onionTop">
          <rect x={CX - 260} y={CY - 280} width={520} height={280} />
        </clipPath>
        <clipPath id="onionBottom">
          <rect x={CX - 260} y={CY} width={520} height={290} />
        </clipPath>
      </defs>

      <ellipse cx={CX} cy={CY + 250} rx={210} ry={24} fill={C.ink} opacity={0.08} />

      <g
        clipPath="url(#onionTop)"
        transform={`translate(${-gap} ${-gap * 0.6}) rotate(${-4 * cut} ${CX} ${CY})`}
      >
        <OnionBody />
      </g>
      <g
        clipPath="url(#onionBottom)"
        transform={`translate(${gap} ${gap * 0.9}) rotate(${4 * cut} ${CX} ${CY})`}
      >
        <OnionBody />
      </g>

      {cook > 0.01 ? (
        <ellipse
          cx={CX}
          cy={CY}
          rx={205}
          ry={220}
          fill={C.accent}
          opacity={0.16 * cook}
        />
      ) : null}

      {water > 0.01 ? (
        <path
          d={`M0,${1900 - 700 * water} q90,-28 180,0 t180,0 t180,0 t180,0 t180,0 t180,0 V1920 H0 Z`}
          fill={C.teal}
          opacity={0.28}
        />
      ) : null}

      {shield > 0.01 ? (
        <circle
          cx={CX}
          cy={CY}
          r={shieldR}
          fill="none"
          stroke={C.accent}
          strokeWidth={10}
          strokeDasharray="30 34"
          strokeDashoffset={-t * 120}
          opacity={shield * 0.9}
        />
      ) : null}

      {Array.from({ length: 9 }, (_, i) => {
        if (gas <= 0.01) {
          return null;
        }
        const ph = ((t * 0.55 + i * 0.17) % 1 + 1) % 1;
        const x = CX + (i - 4) * 26 + Math.sin(t * 3 + i) * 16;
        const y = CY - 30 - ph * 380;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={11}
            fill={C.accent}
            opacity={gas * (0.35 + 0.55 * Math.sin(ph * Math.PI))}
          />
        );
      })}

      {shield > 0.01
        ? Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2 + t * 0.5;
            const d = shieldR - 16 + Math.sin(t * 3.5 + i) * 8;
            return (
              <circle
                key={`s${i}`}
                cx={CX + Math.cos(a) * d}
                cy={CY + Math.sin(a) * d * 1.06}
                r={10}
                fill={C.accent}
                opacity={shield * 0.8}
              />
            );
          })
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

      {cook > 0.01
        ? [0, 1, 2].map((i) => (
            <path
              key={`fo${i}`}
              d={flame(
                CX + (i - 1) * 170,
                CY + 300 - 16 * Math.sin(t * 8 + i),
                62 + 8 * cook,
              )}
              fill={C.accent}
              opacity={cook}
            />
          ))
        : null}

      {EYES.map((e, i) => (
        <g key={`e${i}`} opacity={eyesIn}>
          <ellipse
            cx={e.x}
            cy={e.y}
            rx={64}
            ry={42}
            fill={C.cream}
            stroke={C.ink}
            strokeWidth={9}
          />
          <circle cx={e.x} cy={e.y + 12} r={20} fill={C.ink} />
        </g>
      ))}

      {nerves > 0.01 ? (
        <g
          stroke={C.accent}
          strokeWidth={8}
          strokeLinecap="round"
          fill="none"
          opacity={nerves}
        >
          <path
            d={`M${EYES[0].x - 76},${EYES[0].y - 20} l-26,-22 l22,-6 l-26,-22`}
          />
          <path
            d={`M${EYES[1].x + 76},${EYES[1].y - 20} l26,-22 l-22,-6 l26,-22`}
          />
        </g>
      ) : null}

      {tears > 0.01
        ? EYES.map((e, i) =>
            [0, 1, 2].map((j) => {
              const f = ((t * 0.8 + j * 0.33) % 1 + 1) % 1;
              return (
                <path
                  key={`t${i}${j}`}
                  d={drop(e.x + (j - 1) * 26, e.y + 52 + f * 150, 17)}
                  fill={C.teal}
                  opacity={tears * (1 - f * 0.85)}
                />
              );
            }),
          )
        : null}

      {calm > 0.01
        ? EYES.map((e, i) =>
            [0, 1, 2].map((j) => {
              const f = ((t * 0.35 + j * 0.33) % 1 + 1) % 1;
              return (
                <path
                  key={`c${i}${j}`}
                  d={drop(e.x + (j - 1) * 26, e.y + 52 + f * 120, 15)}
                  fill={C.teal}
                  opacity={calm * (1 - f * 0.85)}
                />
              );
            }),
          )
        : null}
    </svg>
  );
};
