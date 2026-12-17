import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog, rand } from "../lib";
import { beat } from "../timeline";

type Pt = { x: number; y: number; s: number; w: number };
type Sucker = { x: number; y: number; r: number; accent: boolean };

const ARM_COUNT = 8;
const SEGMENTS = 16;
/** The detached arm breaks at this point of its length. */
const SPLIT = 5 / SEGMENTS;
const CUT_INDEX = Math.round(SPLIT * SEGMENTS);
const DETACHED_ARM = 4;

const CENTER_X = 540;
const BODY_Y = 1140;
const BODY_RX = 192;
const BODY_RY = 208;
const BASE_Y = 1246;
const REACH = 436;
const SPREAD = 98;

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

const sampled = (
  i: number,
  k: number,
  t: number,
  held: number,
  boilAmount: number,
): Pt => {
  const d = i - (ARM_COUNT - 1) / 2;
  const s = k / SEGMENTS;
  const sway = Math.sin(t * 1.45 + i * 0.85 + s * 4.1) * (20 + 30 * s) * s;
  const lift = Math.cos(t * 1.15 + i * 0.6 + s * 3.3) * 13 * s;
  const boilX =
    boilAmount > 0
      ? (rand(held * 7.31 + i * 3.7 + k * 1.9) - 0.5) * 10 * boilAmount * s
      : 0;
  const boilY =
    boilAmount > 0
      ? (rand(held * 4.73 + i * 6.1 + k * 2.3) - 0.5) * 10 * boilAmount * s
      : 0;
  return {
    x: CENTER_X + d * 28 + d * SPREAD * Math.pow(s, 1.12) + sway + boilX,
    y: BASE_Y + s * REACH - Math.sin(s * Math.PI) * 44 + lift + boilY,
    s,
    w: 58 * (1 - 0.8 * s),
  };
};

const armPoints = (
  i: number,
  t: number,
  held: number,
  boilAmount: number,
): Pt[] => {
  const points: Pt[] = [];
  for (let k = 0; k <= SEGMENTS; k++) {
    points.push(sampled(i, k, t, held, boilAmount));
  }
  return points;
};

/** After the cut the outer piece drops out of the fan, held between its neighbours. */
const detachedPoints = (
  pts: Pt[],
  t: number,
  held: number,
  boilAmount: number,
  cut: number,
  react: number,
): Pt[] =>
  pts.map((p, k) => {
    if (k < CUT_INDEX) {
      return p;
    }
    const left = sampled(DETACHED_ARM - 1, k, t, held, boilAmount);
    const right = sampled(DETACHED_ARM + 1, k, t, held, boilAmount);
    const mid = (left.x + right.x) / 2;
    const tx = mid + Math.sin(t * 3.1 + p.s * 4) * 4 * cut;
    const ty =
      p.y +
      132 * cut +
      Math.cos(t * 2.6 + p.s * 3.6) * (8 + 10 * react) * cut;
    const torn = 1 - 0.28 * cut * Math.max(0, 1 - (p.s - SPLIT) / 0.18);
    return {
      x: p.x + (tx - p.x) * cut,
      y: p.y + (ty - p.y) * cut,
      s: p.s,
      w: p.w * torn,
    };
  });

const suckers = (
  i: number,
  pts: Pt[],
  t: number,
  tasteFrom: number,
  tasting: number,
): Sucker[] =>
  pts.slice(2).map((p) => {
    const pulseAt = tasteFrom + 0.9 + i * 0.2 + p.s * 1.7;
    const g = Math.exp(-((t - pulseAt) ** 2) / 0.05) * tasting;
    return {
      x: p.x,
      y: p.y,
      r: Math.max(3.5, p.w * 0.17 * (1 + 0.7 * g)),
      accent: g > 0.4,
    };
  });

/** The octopus is the same object for all 60 seconds; beats only change it. */
export const Octopus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const cutStart = beat("13").start;
  const cut = prog(t, cutStart + 0.2, cutStart + 1.6, easeOut);

  const held = Math.floor(frame / 2);
  const boilAmount =
    prog(t, beat("11").start, beat("11").start + 0.5) *
    (1 - prog(t, beat("13").start - 0.3, beat("13").start + 0.4));

  const tasteFrom = beat("06").start;
  const tasteTo = beat("07").end;
  const tasting =
    prog(t, tasteFrom, tasteFrom + 0.4) * (1 - prog(t, tasteTo - 0.5, tasteTo));

  const looking = Math.max(
    prog(t, beat("02").start + 0.3, beat("02").start + 1.5) *
      (1 - prog(t, beat("03").start, beat("03").start + 0.7)),
    prog(t, beat("12").start, beat("12").start + 0.9) *
      (1 - prog(t, beat("13").start - 0.4, beat("13").start + 0.6)),
  );

  const mapIn = prog(t, beat("09").start + 0.2, beat("09").start + 1.2);
  const mapOut = prog(t, beat("10").start, beat("10").start + 1.1);
  const mapOpacity = mapIn * (1 - mapOut);

  // The piece twitches on "moves" and again on "reacts", wherever beat 14 lands.
  const reactLine = beat("14");
  const react =
    Math.exp(-((t - (reactLine.start + 0.95)) ** 2) / 0.05) +
    Math.exp(-((t - (reactLine.end - 0.62)) ** 2) / 0.05);

  const lookX = looking * Math.sin(t * 1.9) * 4;
  const lookY = looking * (15 + Math.sin(t * 2.1) * 2);

  const arms = Array.from({ length: ARM_COUNT }, (_, i) => {
    const pts = armPoints(i, t, held, boilAmount);
    if (i === DETACHED_ARM && cut > 0) {
      const piece = detachedPoints(pts, t, held, boilAmount, cut, react);
      return [pts.slice(0, CUT_INDEX + 1), piece.slice(CUT_INDEX)];
    }
    return [pts];
  });

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <ellipse cx={540} cy={1784} rx={372} ry={30} fill={C.ink} opacity={0.08} />

      {mapOpacity > 0 ? (
        <ellipse
          cx={540}
          cy={BODY_Y + 26}
          rx={252}
          ry={286}
          fill="none"
          stroke={C.ink}
          strokeWidth={5}
          strokeDasharray="18 14"
          strokeDashoffset={mapOut * 190}
          opacity={mapOpacity * 0.7}
        />
      ) : null}

      {arms.map((parts, i) =>
        parts.map((pts, part) => (
          <g key={`${i}-${part}`}>
            <path d={outline(pts)} fill={C.teal} />
            {suckers(i, pts, t, tasteFrom, tasting).map((d, k) => (
              <circle
                key={k}
                cx={d.x}
                cy={d.y}
                r={d.r}
                fill={d.accent ? C.accent : C.cream}
              />
            ))}
          </g>
        )),
      )}

      <ellipse cx={540} cy={BODY_Y} rx={BODY_RX} ry={BODY_RY} fill={C.teal} />
      <ellipse
        cx={500}
        cy={BODY_Y - 66}
        rx={64}
        ry={84}
        fill={C.cream}
        opacity={0.16}
      />
      <circle cx={470} cy={BODY_Y - 26} r={30} fill={C.cream} />
      <circle cx={610} cy={BODY_Y - 26} r={30} fill={C.cream} />
      <circle cx={470 + lookX} cy={BODY_Y - 26 + lookY} r={13} fill={C.ink} />
      <circle cx={610 + lookX} cy={BODY_Y - 26 + lookY} r={13} fill={C.ink} />
    </svg>
  );
};
