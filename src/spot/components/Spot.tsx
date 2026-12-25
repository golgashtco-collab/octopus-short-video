import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

/** Where the figure stands, and the ring of people around him. */
const CX = 540;
const CY = 1180;
const RX = 390;
const RY = 250;

const LOOKERS = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
  return { x: CX + RX * Math.cos(a), y: CY + RY * Math.sin(a) };
});

/**
 * Episode 24: the spotlight effect. Everybody thinks the room is watching
 * them, and the room is watching itself.
 */
export const Spot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const scene1 =
    prog(t, beat("01").start, beat("01").start + 0.4, easeOut) *
    (1 - prog(t, beat("05").start, beat("05").start + 0.4));
  const bars =
    prog(t, beat("05").start, beat("05").start + 0.4, easeOut) *
    (1 - prog(t, beat("13").start, beat("13").start + 0.4));
  const ring2 =
    prog(t, beat("13").start, beat("13").start + 0.4, easeOut) *
    (1 - prog(t, beat("17").start, beat("17").start + 0.4));
  const tail = prog(t, beat("17").start, beat("17").start + 0.6, easeOut);

  const actual = prog(t, beat("10").start, beat("10").start + 0.6, easeOut);
  const cone = 1 - 0.75 * tail;
  const pulse = 0.16 + 0.03 * Math.sin(t * 3);

  const figure = (
    <g>
      <circle cx={CX} cy={CY - 96} r={46} fill={C.ink} />
      <rect
        x={CX - 40}
        y={CY - 52}
        width={80}
        height={120}
        rx={28}
        fill={C.ink}
      />
    </g>
  );

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      {/* the light on him, and how much of it is real */}
      {scene1 > 0.01 || tail > 0.01 ? (
        <g opacity={Math.max(scene1, tail)}>
          <polygon
            points={`${CX},700 ${CX - 250},${CY + 40} ${CX + 250},${CY + 40}`}
            fill={C.accent}
            opacity={pulse * cone}
          />
          {figure}
        </g>
      ) : null}

      {/* 01 to 04: the room, all eyes on him */}
      {scene1 > 0.01 ? (
        <g opacity={scene1}>
          {LOOKERS.map((p, i) => {
            const dx = CX - p.x;
            const dy = CY - p.y;
            const d = Math.hypot(dx, dy) || 1;
            const ex = p.x + (dx / d) * 26;
            const ey = p.y + (dy / d) * 26;
            const tx = p.x + (dx / d) * 78;
            const ty = p.y + (dy / d) * 78;
            return (
              <g key={`l${i}`}>
                <circle cx={p.x} cy={p.y} r={20} fill={C.ink} opacity={0.75} />
                <line
                  x1={ex}
                  y1={ey}
                  x2={tx}
                  y2={ty}
                  stroke={C.accent}
                  strokeWidth={5}
                  strokeDasharray="7 7"
                />
              </g>
            );
          })}
        </g>
      ) : null}

      {/* 05 to 12: what he feared, and what happened */}
      {bars > 0.01 ? (
        <g opacity={bars}>
          <text
            x={140}
            y={930}
            fontFamily={ANTON}
            fontSize={44}
            letterSpacing={1.4}
            fill={C.ink}
            opacity={0.7}
          >
            HE PREDICTED
          </text>
          <rect
            x={140}
            y={960}
            width={644}
            height={96}
            rx={18}
            fill={C.accent}
            opacity={0.9}
          />
          <text
            x={916}
            y={1034}
            textAnchor="end"
            fontFamily={ANTON}
            fontSize={84}
            fill={C.accent}
          >
            46%
          </text>
          <text
            x={140}
            y={1180}
            fontFamily={ANTON}
            fontSize={44}
            letterSpacing={1.4}
            fill={C.ink}
            opacity={0.7 * actual}
          >
            THEY REMEMBERED
          </text>
          <rect
            x={140}
            y={1210}
            width={322 * actual}
            height={96}
            rx={18}
            fill={C.ink}
            opacity={0.55}
          />
          <text
            x={916}
            y={1284}
            textAnchor="end"
            fontFamily={ANTON}
            fontSize={84}
            fill={C.ink}
            opacity={actual}
          >
            23%
          </text>
          <text
            x={CX}
            y={1480}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={34}
            letterSpacing={1.6}
            fill={C.ink}
            opacity={0.45 * actual}
          >
            GILOVICH, MEDVEC &amp; SAVITSKY, 2000
          </text>
        </g>
      ) : null}

      {/* 13 to 16: everybody is their own spotlight */}
      {ring2 > 0.01 ? (
        <g opacity={ring2}>
          {LOOKERS.map((p, i) => (
            <g key={`s${i}`}>
              <polygon
                points={`${p.x},${p.y - 130} ${p.x - 84},${p.y + 26} ${
                  p.x + 84
                },${p.y + 26}`}
                fill={C.accent}
                opacity={0.2}
              />
              <circle cx={p.x} cy={p.y} r={20} fill={C.ink} opacity={0.8} />
            </g>
          ))}
        </g>
      ) : null}
    </svg>
  );
};
