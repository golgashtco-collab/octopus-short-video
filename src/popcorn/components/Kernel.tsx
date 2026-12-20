import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog, rand } from "../../lib";
import { beat } from "../timeline";

const CX = 540;
const CY = 1140;

/** The puff is a bunch of lobes; the ink pass behind the cream pass leaves one outline. */
const LOBES = [
  { dx: 0, dy: 0, r: 0.8 },
  { dx: -0.52, dy: 0.24, r: 0.62 },
  { dx: 0.52, dy: 0.24, r: 0.62 },
  { dx: -0.34, dy: -0.5, r: 0.56 },
  { dx: 0.34, dy: -0.5, r: 0.56 },
  { dx: 0, dy: 0.58, r: 0.5 },
];

/** Water and steam inside the kernel, on fixed seats so every frame is the same. */
const DOTS = Array.from({ length: 6 }, (_, i) => ({
  a: (i / 6) * Math.PI * 2 + 0.6,
  d: 24 + (i % 3) * 22,
}));

const flame = (cx: number, cy: number, s: number) =>
  `M${cx},${cy - 1.25 * s} ` +
  `C${cx + 0.55 * s},${cy - 0.45 * s} ${cx + 0.5 * s},${cy + 0.45 * s} ${cx},${cy + 0.55 * s} ` +
  `C${cx - 0.5 * s},${cy + 0.45 * s} ${cx - 0.55 * s},${cy - 0.45 * s} ${cx},${cy - 1.25 * s} Z`;

/** Episode 7: a sealed kernel that pops, and ends up inside out. */
export const Kernel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const heat =
    prog(t, beat("04").start, beat("04").start + 0.6) *
    (1 - prog(t, beat("10").start, beat("10").start + 0.8));
  const bulge = prog(t, beat("05").start, beat("08").end);
  const gel = prog(t, beat("07").start, beat("07").end);
  const pop = prog(t, beat("09").start, beat("10").start, easeOut);
  const flip = prog(t, beat("12").start, beat("13").end);
  const cool = prog(t, beat("14").start, beat("15").end);

  const kernelR = 150 * (1 + 0.1 * bulge + 0.06 * gel);
  const kernelOpacity = 1 - prog(t, beat("09").start, beat("09").start + 0.45);
  const puffR = 150 * (0.5 + 1.2 * pop + 0.3 * flip);
  const puffOpacity = prog(t, beat("09").start, beat("09").start + 0.3);
  const shardIn = prog(t, beat("13").start, beat("13").end);
  const shardOut = 140 + 320 * prog(t, beat("09").start, beat("10").start, easeOut);
  const shardDist = shardOut * (1 - shardIn) + puffR * 0.34 * shardIn;
  const shardSize = 66 * (1 - 0.55 * shardIn);
  const shardOpacity =
    prog(t, beat("09").start, beat("09").start + 0.25) *
    (1 - prog(t, beat("15").start, beat("15").start + 0.6));

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <ellipse
        cx={CX}
        cy={CY + 320}
        rx={puffR * 0.9}
        ry={26}
        fill={C.ink}
        opacity={0.08}
      />

      {heat > 0.01 ? (
        <g opacity={heat}>
          {[0, 1, 2].map((i) => {
            const x = CX + (i - 1) * 150;
            const s = 52 + 14 * Math.sin(t * 9 + i * 1.7) + 8 * heat;
            return (
              <path
                key={i}
                d={flame(
                  x,
                  CY + kernelR + 130 - 20 * Math.sin(t * 7 + i),
                  s,
                )}
                fill={C.accent}
              />
            );
          })}
        </g>
      ) : null}

      {kernelOpacity > 0.01 ? (
        <g opacity={kernelOpacity}>
          <ellipse
            cx={CX}
            cy={CY}
            rx={kernelR}
            ry={kernelR * 1.12}
            fill={C.ink}
          />
          <ellipse
            cx={CX}
            cy={CY}
            rx={kernelR * (0.62 + 0.06 * gel)}
            ry={kernelR * 0.76}
            fill={C.cream}
          />
          {gel > 0.01 ? (
            <ellipse
              cx={CX}
              cy={CY}
              rx={kernelR * 0.5}
              ry={kernelR * 0.62}
              fill={C.teal}
              opacity={0.12 * gel}
            />
          ) : null}
          {DOTS.map((d, i) => {
            const cx = CX + Math.cos(d.a) * d.d;
            const cy0 = CY + Math.sin(d.a) * d.d * 1.15;
            const steam = prog(
              t,
              beat("04").start + i * 0.1,
              beat("05").start + i * 0.1,
            );
            const rise = ((t * 0.9 + i * 0.23) % 1 + 1) % 1;
            const r = 9 + 3 * gel;
            return (
              <g key={i}>
                {steam < 0.99 ? (
                  <circle
                    cx={cx}
                    cy={cy0}
                    r={r}
                    fill={C.teal}
                    opacity={1 - steam}
                  />
                ) : null}
                {steam > 0.01 ? (
                  <circle
                    cx={cx}
                    cy={cy0 - 70 * steam * rise}
                    r={r - 1}
                    fill={C.cream}
                    stroke={C.ink}
                    strokeWidth={2.5}
                    opacity={steam * 0.9}
                  />
                ) : null}
              </g>
            );
          })}
        </g>
      ) : null}

      {puffOpacity > 0.01 ? (
        <g opacity={puffOpacity}>
          <g fill={C.ink} stroke={C.ink} strokeWidth={14}>
            {LOBES.map((l, i) => (
              <circle
                key={`s${i}`}
                cx={CX + l.dx * puffR}
                cy={CY + l.dy * puffR}
                r={l.r * puffR}
              />
            ))}
          </g>
          <g fill={C.cream}>
            {LOBES.map((l, i) => (
              <circle
                key={`f${i}`}
                cx={CX + l.dx * puffR}
                cy={CY + l.dy * puffR}
                r={l.r * puffR}
              />
            ))}
          </g>
          {cool > 0.01
            ? Array.from({ length: 14 }, (_, i) => {
                const a = rand(i * 3.7) * Math.PI * 2;
                const d = 0.18 + rand(i * 7.1) * 0.5;
                const show = Math.min(1, cool * 12 - i * 0.8);
                if (show <= 0) {
                  return null;
                }
                return (
                  <circle
                    key={`b${i}`}
                    cx={CX + Math.cos(a) * d * puffR}
                    cy={CY + Math.sin(a) * d * puffR * 1.05}
                    r={12 + rand(i * 1.9) * 18}
                    fill={C.paper}
                    stroke={C.ink}
                    strokeWidth={4}
                    opacity={show * 0.5}
                  />
                );
              })
            : null}
        </g>
      ) : null}

      {shardOpacity > 0.01
        ? [0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2 + 0.4 + t * 0.4 * (1 - shardIn);
            const x = CX + Math.cos(a) * shardDist;
            const y = CY + Math.sin(a) * shardDist * 1.08;
            const rot = (i * 47 + t * 40 * (1 - shardIn)) % 360;
            const h = shardSize * 0.55;
            const w = shardSize * 0.62;
            return (
              <g
                key={`k${i}`}
                transform={`translate(${x} ${y}) rotate(${rot})`}
                opacity={shardOpacity}
              >
                <path
                  d={`M0,${-h} Q${w},0 0,${h} Q${-w},0 0,${-h} Z`}
                  fill={C.ink}
                />
              </g>
            );
          })
        : null}

      {["17", "18", "19"].map((id, i) => {
        const on =
          prog(t, beat(id).start, beat(id).start + 0.4) *
          (1 - prog(t, beat("20").start, beat("20").start + 0.5));
        if (on <= 0.01) {
          return null;
        }
        const x = [330, 540, 750][i];
        const y = 1610;
        return (
          <g key={id} opacity={on}>
            {i === 2 ? (
              <g>
                <ellipse cx={x} cy={y} rx={34} ry={52} fill={C.ink} />
                <path
                  d={`M${x - 16},${y - 34} L${x + 4},${y - 4} L${x - 14},${y + 28}`}
                  fill="none"
                  stroke={C.paper}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <g>
                <ellipse cx={x} cy={y} rx={48} ry={56} fill={C.ink} />
                <ellipse cx={x} cy={y} rx={28} ry={34} fill={C.cream} />
                {i === 0 ? (
                  <circle
                    cx={x}
                    cy={y}
                    r={19}
                    fill={C.cream}
                    stroke={C.accent}
                    strokeWidth={7}
                  />
                ) : (
                  [0, 1, 2].map((j) => (
                    <circle
                      key={j}
                      cx={x + (j - 1) * 18}
                      cy={y - 78 - j * 20}
                      r={8}
                      fill={C.cream}
                      stroke={C.ink}
                      strokeWidth={3}
                    />
                  ))
                )}
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};
