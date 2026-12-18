import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, prog } from "../../lib";
import { beat } from "../timeline";

/** One organ: the bag, its two tubes, the shield rings and the acid inside. */
const BAG =
  "M500,870 C570,865 660,900 690,985 C720,1070 725,1180 690,1250 " +
  "C650,1330 560,1360 490,1335 C420,1310 380,1230 385,1130 " +
  "C390,1035 430,900 500,870 Z";

const drop = (cx: number, cy: number, s: number) =>
  `M${cx},${cy - 1.15 * s} ` +
  `C${cx + 0.5 * s},${cy - 0.45 * s} ${cx + 0.82 * s},${cy - 0.06 * s} ${cx + 0.82 * s},${cy + 0.3 * s} ` +
  `A${0.82 * s},${0.82 * s} 0 0 1 ${cx - 0.82 * s},${cy + 0.3 * s} ` +
  `C${cx - 0.82 * s},${cy - 0.06 * s} ${cx - 0.5 * s},${cy - 0.45 * s} ${cx},${cy - 1.15 * s} Z`;

/** A grown squiggle: one turn and a tail, turning as it swims. */
const germ = (cx: number, cy: number, r: number, phase: number) => {
  const pts: string[] = [];
  for (let k = 0; k <= 26; k++) {
    const a = phase + k * 0.5;
    const rr = r * (0.3 + (k / 26) * 0.7);
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr * 0.78;
    pts.push(`${k === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
};

const DROPS = [
  { x: 505, y: 1150, s: 22, ph: 0 },
  { x: 600, y: 1110, s: 18, ph: 1.3 },
  { x: 452, y: 1250, s: 20, ph: 2.1 },
  { x: 640, y: 1215, s: 17, ph: 3.2 },
  { x: 560, y: 1270, s: 15, ph: 4.4 },
];

const GERMS = [
  { x: 452, y: 1168, r: 15, ph: 0 },
  { x: 592, y: 1222, r: 19, ph: 1.7 },
  { x: 520, y: 1284, r: 13, ph: 3.1 },
];

/** Episode 3: the stomach that keeps from digesting itself. */
export const Stomach: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const renew = (t * 46) % 38;
  const beads = prog(t, beat("09").start, beat("09").start + 0.6);
  const neutral = prog(t, beat("10").start, beat("10").start + 0.8);
  const burnGrow =
    prog(t, beat("13").start + 0.1, beat("13").start + 0.7) *
    (1 - prog(t, beat("18").start + 0.6, beat("19").start + 0.5));
  const leak =
    prog(t, beat("17").start, beat("17").start + 0.6) *
    (1 - prog(t, beat("18").start + 0.4, beat("19").start + 0.3));
  const burn = burnGrow * (1 + 0.35 * leak);
  const germs =
    prog(t, beat("16").start, beat("16").start + 0.5) *
    (1 - prog(t, beat("18").start + 0.2, beat("18").start + 0.8));
  const pills =
    prog(t, beat("18").start + 0.4, beat("18").start + 0.8) *
    (1 - prog(t, beat("19").end - 0.2, beat("19").end + 0.5));

  const look = Math.min(1, burn);
  const lookX = -11 * look + (1 - look) * Math.sin(t * 1.6) * 3;
  const lookY = 12 * look;

  const bubbles = 0.5 - 0.5 * Math.cos(t * 2.1);

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <ellipse cx={545} cy={1432} rx={296} ry={26} fill={C.ink} opacity={0.08} />

      <rect x={479} y={650} width={50} height={290} rx={25} fill={C.teal} />
      <line
        x1={416}
        y1={1236}
        x2={262}
        y2={1300}
        stroke={C.teal}
        strokeWidth={46}
        strokeLinecap="round"
      />

      <path d={BAG} fill={C.teal} />
      <ellipse cx={486} cy={982} rx={58} ry={76} fill={C.cream} opacity={0.16} />

      <g transform="translate(545 1120) scale(0.84) translate(-545 -1120)">
        <path
          d={BAG}
          fill="none"
          stroke={C.cream}
          strokeWidth={18}
          strokeLinecap="round"
        />
        <path
          d={BAG}
          fill="none"
          stroke={C.ink}
          strokeWidth={6}
          strokeDasharray="4 34"
          strokeDashoffset={-renew}
          opacity={0.7}
        />
      </g>
      {beads > 0.01 ? (
        <g transform="translate(545 1120) scale(0.72) translate(-545 -1120)">
          <path
            d={BAG}
            fill="none"
            stroke={C.cream}
            strokeWidth={16}
            strokeDasharray="18 24"
            strokeDashoffset={(t * 14) % 42}
            strokeLinecap="round"
            opacity={0.85 * beads}
          />
        </g>
      ) : null}

      {burnGrow > 0.01 ? (
        <ellipse
          cx={432}
          cy={1212}
          rx={46 * Math.min(1.2, burnGrow)}
          ry={34 * Math.min(1.2, burnGrow)}
          transform="rotate(-25 432 1212)"
          fill={C.accent}
          opacity={0.92 * Math.min(1, burnGrow) * (1 - prog(t, beat("18").start + 0.6, beat("19").start + 0.5))}
        />
      ) : null}

      {DROPS.map((d, j) => {
        const x = d.x + Math.sin(t * 0.9 + d.ph) * 10;
        const y = d.y + Math.cos(t * 1.2 + d.ph) * 14;
        const calm = j % 2 === 1 ? neutral : 0;
        return (
          <g key={j}>
            <path d={drop(x, y, d.s)} fill={C.accent} opacity={1 - calm} />
            <path d={drop(x, y, d.s)} fill={C.cream} opacity={0.8 * calm} />
          </g>
        );
      })}

      <g opacity={leak * 0.95} fill={C.accent}>
        <path d={drop(470, 1180 + Math.sin(t * 3) * 5, 15)} />
        <path d={drop(505, 1230 + Math.cos(t * 2.6) * 5, 13)} />
      </g>

      {germs > 0.01 ? (
        <g
          fill="none"
          stroke={C.ink}
          strokeWidth={9}
          strokeLinecap="round"
          opacity={germs}
        >
          {GERMS.map((g, j) => (
            <path
              key={j}
              d={germ(
                g.x + Math.sin(t * 1.3 + j) * 12,
                g.y + Math.cos(t * 1.1 + j * 1.4) * 10,
                g.r,
                g.ph + t * 2.4,
              )}
            />
          ))}
        </g>
      ) : null}

      <circle cx={505} cy={1035} r={29} fill={C.cream} />
      <circle cx={620} cy={1035} r={29} fill={C.cream} />
      <circle cx={505 + lookX} cy={1035 + lookY} r={12 + bubbles} fill={C.ink} />
      <circle cx={620 + lookX} cy={1035 + lookY} r={12 + bubbles} fill={C.ink} />

      {pills > 0.01
        ? Array.from({ length: 4 }, (_, j) => {
            const f =
              (((t - beat("18").start - 0.4) / 1.5 + j * 0.23) % 1 + 1) % 1;
            return (
              <rect
                key={j}
                x={452 + j * 40}
                y={600 + f * 720}
                width={60}
                height={26}
                rx={13}
                fill={C.cream}
                stroke={C.ink}
                strokeWidth={6}
                opacity={pills}
                transform={`rotate(${(j % 2 === 0 ? -18 : 16) + Math.sin(t * 2 + j) * 6} ${482 + j * 40} ${613 + f * 720})`}
              />
            );
          })
        : null}
    </svg>
  );
};
