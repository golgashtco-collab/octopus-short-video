import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, prog } from "../../lib";
import { beat } from "../timeline";

/** Four fingers and a thumb; the nerves and the ridges live on top of them. */
const FINGERS = [
  { x: 436, top: 800, w: 46, h: 280 }, // index: the cut nerve
  { x: 487, top: 776, w: 46, h: 300 }, // middle
  { x: 538, top: 800, w: 46, h: 280 }, // ring
  { x: 589, top: 840, w: 44, h: 250 }, // pinky
];
const CUT = 0;

const drop = (cx: number, cy: number, s: number) =>
  `M${cx},${cy - 1.15 * s} ` +
  `C${cx + 0.5 * s},${cy - 0.45 * s} ${cx + 0.82 * s},${cy - 0.06 * s} ${cx + 0.82 * s},${cy + 0.3 * s} ` +
  `A${0.82 * s},${0.82 * s} 0 0 1 ${cx - 0.82 * s},${cy + 0.3 * s} ` +
  `C${cx - 0.82 * s},${cy - 0.06 * s} ${cx - 0.5 * s},${cy - 0.45 * s} ${cx},${cy - 1.15 * s} Z`;

/** Episode 5: the wrinkle that is not water soaking in. */
export const Hand: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const wrinkle = prog(t, beat("02").start, beat("02").start + 0.8);
  const cut = prog(t, beat("08").start + 0.3, beat("09").start + 0.6);
  const nerveMain =
    prog(t, beat("05").start, beat("05").start + 0.5) *
    (1 - prog(t, beat("12").start, beat("12").start + 0.5));
  const nerveBack =
    prog(t, beat("18").start, beat("18").start + 0.5) *
    (1 - prog(t, beat("20").start, beat("20").start + 0.6));
  const nerve = Math.max(nerveMain, nerveBack);
  const drain =
    prog(t, beat("12").start, beat("12").start + 0.5) *
    (1 - prog(t, beat("15").start - 0.2, beat("15").start + 0.4));
  const ball =
    prog(t, beat("15").start, beat("15").start + 0.5) *
    (1 - prog(t, beat("16").start, beat("16").start + 0.4));

  const trunk = `M540,1560 L540,1180`;
  const branch = (f: (typeof FINGERS)[number]) => {
    const cx = f.x + f.w / 2;
    return `M540,1180 C540,${f.top + 210} ${cx},${f.top + 220} ${cx},${f.top + 130}`;
  };

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <ellipse cx={540} cy={1580} rx={210} ry={24} fill={C.ink} opacity={0.08} />

      <rect x={452} y={1326} width={176} height={214} rx={34} fill={C.teal} />
      <rect
        x={360}
        y={1120}
        width={54}
        height={180}
        rx={27}
        fill={C.teal}
        transform="rotate(-32 387 1210)"
      />
      <rect x={428} y={1040} width={224} height={380} rx={72} fill={C.teal} />
      {FINGERS.map((f, i) => (
        <rect
          key={i}
          x={f.x}
          y={f.top}
          width={f.w}
          height={f.h}
          rx={f.w / 2}
          fill={C.teal}
        />
      ))}

      {Array.from({ length: 3 }, (_, j) => {
        const fall = prog(
          t,
          beat("01").start + j * 0.12,
          beat("01").end - 0.1,
        );
        const cx = [459, 510, 561][j];
        const o =
          t >= beat("01").start && t < beat("02").start + 0.3
            ? 1 - prog(t, beat("02").start, beat("02").start + 0.3)
            : 0;
        return (
          <path
            key={`d${j}`}
            d={drop(cx, 668 + 120 * fall, 20)}
            fill={C.teal}
            opacity={o}
          />
        );
      })}

      <g fill="none" stroke={C.accent} strokeWidth={9} strokeLinecap="round">
        <path
          d={trunk}
          opacity={nerve}
          strokeDasharray="18 26"
          strokeDashoffset={-t * 130}
        />
        {FINGERS.map((f, i) => {
          const isCut = i === CUT;
          const o = nerve * (isCut ? 1 - cut : 1);
          return (
            <path
              key={`n${i}`}
              d={branch(f)}
              opacity={o}
              strokeDasharray="18 26"
              strokeDashoffset={-t * 130}
            />
          );
        })}
      </g>

      {cut > 0.01 ? (
        <g
          stroke={C.accent}
          strokeWidth={10}
          strokeLinecap="round"
          opacity={cut}
        >
          <line x1={440} y1={950} x2={478} y2={990} />
          <line x1={478} y1={950} x2={440} y2={990} />
        </g>
      ) : null}

      <g fill="none" stroke={C.cream} strokeWidth={5} strokeLinecap="round">
        {FINGERS.map((f, i) => {
          const cx = f.x + f.w / 2;
          const o = wrinkle * (i === CUT ? 1 - cut : 1);
          if (o < 0.01) {
            return null;
          }
          return (
            <g key={`w${i}`} opacity={o}>
              {[44, 66, 88].map((dy) => (
                <path
                  key={dy}
                  d={`M${cx - 17},${f.top + dy} q 5.7 -7 11.4 0 t 11.4 0 t 11.4 0`}
                />
              ))}
            </g>
          );
        })}
      </g>

      {drain > 0.01
        ? Array.from({ length: 3 }, (_, j) => {
            const f = ((t * 0.8 + j * 0.33) % 1 + 1) % 1;
            const side = j % 2 === 0 ? -1 : 1;
            return (
              <circle
                key={`r${j}`}
                cx={561 + side * (16 + f * 58)}
                cy={844 + j * 22}
                r={7}
                fill={C.cream}
                stroke={C.ink}
                strokeWidth={3}
                opacity={drain * (1 - f * 0.8)}
              />
            );
          })
        : null}

      {ball > 0.01 ? (
        <g opacity={ball}>
          <circle
            cx={510}
            cy={742}
            r={40}
            fill={C.cream}
            stroke={C.ink}
            strokeWidth={8}
          />
          <g stroke={C.ink} strokeWidth={9} strokeLinecap="round" fill="none">
            <line x1={482} y1={660} x2={482} y2={692} />
            <line x1={538} y1={660} x2={538} y2={692} />
            <path d="M472,682 L482,694 L492,682" />
            <path d="M528,682 L538,694 L548,682" />
          </g>
        </g>
      ) : null}
    </svg>
  );
};
