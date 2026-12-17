import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeIn, prog } from "../../lib";
import { beat } from "../timeline";

type Pt = { x: number; y: number; s: number; w: number };

const ARM_COUNT = 8;
const SEGMENTS = 16;
const CENTER_X = 540;
const BODY_Y = 1140;
const BODY_RX = 192;
const BODY_RY = 208;
const BASE_Y = 1246;
const REACH = 436;
const SPREAD = 98;

/** Blue blood: copper carries the oxygen. The one new colour of the film. */
const BLOOD = "#2C5C8A";
const COPPER = "#B0723D";

const normalAt = (pts: Pt[], k: number) => {
  const prev = pts[Math.max(0, k - 1)];
  const next = pts[Math.min(pts.length - 1, k + 1)];
  const tx = next.x - prev.x;
  const ty = next.y - prev.y;
  const len = Math.hypot(tx, ty) || 1;
  return { nx: -ty / len, ny: tx / len };
};

const outline = (pts: Pt[]): string => {
  const left: string[] = [];
  const right: string[] = [];
  pts.forEach((p, k) => {
    const { nx, ny } = normalAt(pts, k);
    const half = p.w / 2;
    left.push(`${(p.x + nx * half).toFixed(1)},${(p.y + ny * half).toFixed(1)}`);
    right.push(`${(p.x - nx * half).toFixed(1)},${(p.y - ny * half).toFixed(1)}`);
  });
  return `M${left.join(" L")} L${right.reverse().join(" L")} Z`;
};

const sampled = (i: number, k: number, t: number): Pt => {
  const d = i - (ARM_COUNT - 1) / 2;
  const s = k / SEGMENTS;
  const sway = Math.sin(t * 1.45 + i * 0.85 + s * 4.1) * (20 + 30 * s) * s;
  const lift = Math.cos(t * 1.15 + i * 0.6 + s * 3.3) * 13 * s;
  return {
    x: CENTER_X + d * 28 + d * SPREAD * Math.pow(s, 1.12) + sway,
    y: BASE_Y + s * REACH - Math.sin(s * Math.PI) * 44 + lift,
    s,
    w: 58 * (1 - 0.8 * s),
  };
};

const heartPath = (cx: number, cy: number, s: number) =>
  `M${cx},${cy + s} ` +
  `C${cx - 0.55 * s},${cy + 0.55 * s} ${cx - s},${cy + 0.15 * s} ${cx - s},${cy - 0.25 * s} ` +
  `C${cx - s},${cy - 0.65 * s} ${cx - 0.55 * s},${cy - 0.9 * s} ${cx - 0.25 * s},${cy - 0.9 * s} ` +
  `C${cx - 0.1 * s},${cy - 0.9 * s} ${cx},${cy - 0.8 * s} ${cx},${cy - 0.68 * s} ` +
  `C${cx},${cy - 0.8 * s} ${cx + 0.1 * s},${cy - 0.9 * s} ${cx + 0.25 * s},${cy - 0.9 * s} ` +
  `C${cx + 0.55 * s},${cy - 0.9 * s} ${cx + s},${cy - 0.65 * s} ${cx + s},${cy - 0.25 * s} ` +
  `C${cx + s},${cy + 0.15 * s} ${cx + 0.55 * s},${cy + 0.55 * s} ${cx},${cy + s} Z`;

const dropPath = (cx: number, cy: number, s: number) =>
  `M${cx},${cy - 1.15 * s} ` +
  `C${cx + 0.5 * s},${cy - 0.45 * s} ${cx + 0.82 * s},${cy - 0.06 * s} ${cx + 0.82 * s},${cy + 0.3 * s} ` +
  `A${0.82 * s},${0.82 * s} 0 0 1 ${cx - 0.82 * s},${cy + 0.3 * s} ` +
  `C${cx - 0.82 * s},${cy - 0.06 * s} ${cx - 0.5 * s},${cy - 0.45 * s} ${cx},${cy - 1.15 * s} Z`;

/** Episode 2: the same octopus, its three hearts and its copper blood. */
export const OctopusHearts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // The heart that stops: while it swims on beat 05 and while it jets on 18-19.
  const swim =
    prog(t, beat("05").start, beat("05").start + 0.5) *
    (1 - prog(t, beat("06").start, beat("06").start + 0.5));
  const jet =
    prog(t, beat("18").start, beat("18").start + 0.45) *
    (1 - prog(t, beat("20").start, beat("20").start + 0.7));
  const travelling = Math.max(swim, jet);
  const stopped = Math.max(
    prog(t, beat("05").start + 0.3, beat("05").start + 0.8) *
      (1 - prog(t, beat("06").start + 0.1, beat("06").start + 0.6)),
    prog(t, beat("18").start + 0.25, beat("18").start + 0.7) *
      (1 - prog(t, beat("20").start + 0.2, beat("20").start + 0.9)),
  );

  // One lub-dub of the hearts, 0 to 1.
  const ph = (((t * 1.25) % 1) + 1) % 1;
  const pulse =
    Math.exp(-(ph ** 2) / 0.006) + 0.55 * Math.exp(-((ph - 0.2) ** 2) / 0.005);

  const gills =
    prog(t, beat("03").start, beat("03").start + 0.4) *
    (1 - prog(t, beat("03").end - 0.3, beat("03").end + 0.2));
  const mainPumps = Math.max(
    prog(t, beat("04").start, beat("04").start + 0.4) *
      (1 - prog(t, beat("04").end - 0.3, beat("04").end + 0.2)),
    prog(t, beat("11").start, beat("11").start + 0.4) *
      (1 - prog(t, beat("11").end - 0.3, beat("11").end + 0.2)),
    prog(t, beat("15").start, beat("15").start + 0.5) *
      (1 - prog(t, beat("20").start - 0.4, beat("20").start + 0.4)),
  );

  // Beats 08-13 belong to the blood drop; 09 crosses out the red, iron one.
  const dropIn = prog(t, beat("08").start - 0.15, beat("08").start + 0.5);
  const dropOut = prog(t, beat("14").start - 0.35, beat("14").start + 0.1, easeIn);
  const drop = dropIn * (1 - dropOut);
  const heartsDim = 1 - 0.85 * drop;
  const ours =
    prog(t, beat("09").start - 0.1, beat("09").start + 0.35) * drop;
  const crossed = prog(t, beat("09").end - 0.35, beat("09").end + 0.1, easeIn);
  const thick =
    prog(t, beat("10").start, beat("10").start + 0.6) *
    (1 - prog(t, beat("12").start, beat("12").start + 0.5));
  const pressure =
    prog(t, beat("11").start, beat("11").start + 0.5) *
    (1 - prog(t, beat("11").end - 0.4, beat("11").end + 0.1));
  const cold =
    prog(t, beat("12").start, beat("12").start + 0.6) *
    (1 - prog(t, beat("14").start - 0.3, beat("14").start + 0.2));
  const better =
    prog(t, beat("13").start, beat("13").start + 0.5) *
    (1 - prog(t, beat("14").start - 0.3, beat("14").start + 0.2));
  const upgrade =
    prog(t, beat("17").start, beat("17").start + 0.5) *
    (1 - prog(t, beat("18").start - 0.2, beat("18").start + 0.3));

  const looking = Math.max(
    prog(t, beat("02").start, beat("02").start + 0.8) *
      (1 - prog(t, beat("03").start + 0.6, beat("03").start + 1.3)),
    prog(t, beat("18").start, beat("18").start + 0.6) *
      (1 - prog(t, beat("20").start, beat("20").start + 0.6)),
  );

  const drift = 140 * swim - 130 * jet;
  const tilt = -5 * swim + 5 * jet;
  const lookX = looking * Math.sin(t * 1.9) * 3;
  const lookY = -16 * looking + looking * Math.sin(t * 2.1) * 2;

  const arms = Array.from({ length: ARM_COUNT }, (_, i) => {
    const pts: Pt[] = [];
    for (let k = 0; k <= SEGMENTS; k++) {
      pts.push(sampled(i, k, t));
    }
    return pts;
  });

  const mainS =
    104 *
    (1 + (0.06 + 0.08 * mainPumps + 0.05 * pressure) * pulse * (1 - stopped));
  const gillS = 46 * (1 + (0.07 + 0.1 * gills) * pulse);
  const dropS = 118 * (1 + 0.05 * better - 0.06 * pressure * Math.sin(t * 8) + 0.03 * cold);
  const dropY = 760 + 8 * cold;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <ellipse cx={540} cy={1784} rx={372} ry={30} fill={C.ink} opacity={0.08} />

      <g transform={`translate(${drift} ${-14 * travelling}) rotate(${tilt} 540 1140)`}>
        {arms.map((pts, i) => (
          <g key={i}>
            <path d={outline(pts)} fill={C.teal} />
            {pts.slice(2).map((p, k) => (
              <circle
                key={k}
                cx={p.x}
                cy={p.y}
                r={Math.max(3.5, p.w * 0.17)}
                fill={C.cream}
              />
            ))}
          </g>
        ))}

        <line
          x1={540}
          y1={856}
          x2={540}
          y2={990}
          stroke={C.ink}
          strokeWidth={10}
          opacity={0.9}
        />
        {Array.from({ length: 5 }, (_, j) => {
          const f = (((t * 0.7 + j / 5) % 1) + 1) % 1;
          if (f > mainPumps) {
            return null;
          }
          return (
            <circle
              key={j}
              cx={540 + Math.sin(f * Math.PI) * 14}
              cy={866 + f * 110}
              r={9}
              fill={C.ink}
            />
          );
        })}

        <ellipse cx={540} cy={BODY_Y} rx={BODY_RX} ry={BODY_RY} fill={C.teal} />
        <ellipse
          cx={500}
          cy={BODY_Y - 66}
          rx={64}
          ry={84}
          fill={C.cream}
          opacity={0.16}
        />
        {gills > 0.01 ? (
          <g
            opacity={gills}
            stroke={C.cream}
            strokeWidth={7}
            strokeLinecap="round"
            fill="none"
          >
            {[0, 1, 2].map((j) => (
              <React.Fragment key={j}>
                <path d={`M${424 - j * 8},${1000 + j * 24} q -26,-12 -34,-34`} />
                <path d={`M${656 + j * 8},${1000 + j * 24} q 26,-12 34,-34`} />
              </React.Fragment>
            ))}
          </g>
        ) : null}
        <circle cx={470} cy={BODY_Y - 26} r={30} fill={C.cream} />
        <circle cx={610} cy={BODY_Y - 26} r={30} fill={C.cream} />
        <circle cx={470 + lookX} cy={BODY_Y - 26 + lookY} r={13} fill={C.ink} />
        <circle cx={610 + lookX} cy={BODY_Y - 26 + lookY} r={13} fill={C.ink} />
      </g>

      <g opacity={heartsDim}>
        <path d={heartPath(356, 812, gillS)} fill={C.teal} />
        <path d={heartPath(724, 812, gillS)} fill={C.teal} />
        {upgrade > 0.01 ? (
          <path
            d={heartPath(540, 760, mainS + 16 + 10 * upgrade)}
            fill="none"
            stroke={C.teal}
            strokeWidth={8}
            opacity={upgrade * 0.8}
          />
        ) : null}
        <path d={heartPath(540, 760, mainS)} fill={C.accent} opacity={1 - stopped} />
        <path
          d={heartPath(540, 760, mainS)}
          fill={C.paper}
          stroke={C.ink}
          strokeWidth={6}
          opacity={stopped}
        />
        {stopped > 0.01 ? (
          <line
            x1={540 - 132 * stopped}
            y1={778}
            x2={540 + 132 * stopped}
            y2={778}
            stroke={C.ink}
            strokeWidth={8}
            strokeLinecap="round"
          />
        ) : null}
      </g>

      {drop > 0.01 ? (
        <g opacity={drop}>
          {cold > 0.01
            ? Array.from({ length: 7 }, (_, j) => {
                const f = (((t * 0.5 + j * 0.143) % 1) + 1) % 1;
                return (
                  <circle
                    key={j}
                    cx={320 + j * 74 + Math.sin(t * 1.1 + j) * 9}
                    cy={540 + f * 380}
                    r={7}
                    fill="none"
                    stroke={BLOOD}
                    strokeWidth={4}
                    opacity={cold * 0.7}
                  />
                );
              })
            : null}

          <path
            d={dropPath(540, dropY, dropS)}
            fill={BLOOD}
            stroke={C.ink}
            strokeWidth={6 + 8 * thick}
          />
          <circle cx={540} cy={dropY + 30} r={30} fill={COPPER} />

          {pressure > 0.01 ? (
            <g opacity={pressure}>
              <line
                x1={330 + 56 * pressure}
                y1={690}
                x2={330 + 56 * pressure}
                y2={830}
                stroke={C.ink}
                strokeWidth={12}
                strokeLinecap="round"
              />
              <line
                x1={750 - 56 * pressure}
                y1={690}
                x2={750 - 56 * pressure}
                y2={830}
                stroke={C.ink}
                strokeWidth={12}
                strokeLinecap="round"
              />
            </g>
          ) : null}

          {better > 0.01
            ? Array.from({ length: 6 }, (_, j) => {
                const f = (((t * 0.9 + j * 0.167) % 1) + 1) % 1;
                const side = j % 2 === 0 ? -1 : 1;
                return (
                  <circle
                    key={j}
                    cx={540 + side * (250 - f * 168)}
                    cy={700 + (j % 3) * 44 + Math.sin(t * 2 + j) * 8}
                    r={13}
                    fill={C.cream}
                    stroke={C.ink}
                    strokeWidth={4}
                    opacity={better * Math.min(1, f * 4) * Math.min(1, (1 - f) * 6)}
                  />
                );
              })
            : null}

          <path
            d={dropPath(300, 760, 50 * (1 + 0.06 * pulse))}
            fill={C.accent}
            opacity={ours * (1 - 0.75 * crossed)}
          />
          {crossed > 0.01 ? (
            <g stroke={C.ink} strokeWidth={9} strokeLinecap="round">
              <line
                x1={268}
                y1={724}
                x2={268 + 64 * crossed}
                y2={724 + 74 * crossed}
              />
              <line
                x1={332}
                y1={724}
                x2={332 - 64 * crossed}
                y2={724 + 74 * crossed}
              />
            </g>
          ) : null}
        </g>
      ) : null}
    </svg>
  );
};
