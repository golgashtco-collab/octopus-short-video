import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeInOut, prog } from "../../lib";
import { beat, chapterOf, TIME_LONG } from "../timeline";

const GRID_X = 1090;
const GRID_Y = 150;
const PITCH_X = 40;
const PITCH_Y = 10.4;
const CW = 30;
const CH = 8;
const YEARS = 80;
const COLS = 12;
const PANEL_X = 1600;
const PANEL_W = 240;

const wedge = (cx: number, cy: number, r: number, deg: number) => {
  const a0 = -Math.PI / 2;
  const a1 = a0 + (deg * Math.PI) / 180;
  const large = deg > 180 ? 1 : 0;
  return (
    `M${cx},${cy} L${(cx + Math.cos(a0) * r).toFixed(1)},${(cy + Math.sin(a0) * r).toFixed(1)} ` +
    `A${r},${r} 0 ${large} 1 ${(cx + Math.cos(a1) * r).toFixed(1)},${(cy + Math.sin(a1) * r).toFixed(1)} Z`
  );
};

/** Six chapters, one grid: a life in nine hundred and sixty months. */
export const Stage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const line = TIME_LONG.find((l) => t >= l.start && t < l.end);
  const chapter = line ? chapterOf(line.id) : 1;

  const sweep = prog(t, beat("10").start, beat("13").end, easeInOut);
  const grow6 = prog(t, beat("41").start, beat("46").start, easeInOut);
  let age = 12;
  if (t >= beat("09").start) {
    age = 12 + 43 * sweep;
  }
  if (t >= beat("33").start) {
    age = 55;
  }
  if (t >= beat("41").start) {
    age = 55 + 25 * grow6;
  }

  const lived = Math.floor(Math.min(YEARS, age) * COLS);
  const summers = prog(t, beat("01").start, beat("02").start);
  const bands = prog(t, beat("14").start, beat("14").end);
  const bandFade = 1 - prog(t, beat("17").start, beat("17").start + 0.6);
  const memory = prog(t, beat("17").start, beat("21").end);
  const yearDeg = 360 / Math.max(1, age);

  return (
    <svg
      viewBox="0 0 1920 1080"
      width={1920}
      height={1080}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <defs>
        <pattern
          id="months"
          x={GRID_X}
          y={GRID_Y}
          width={PITCH_X}
          height={PITCH_Y}
          patternUnits="userSpaceOnUse"
        >
          <rect x={0} y={0} width={CW} height={CH} rx={2} fill={C.ink} opacity={0.1} />
        </pattern>
        <clipPath id="hourglass">
          <path d="M1660,200 H1830 L1745,370 L1830,540 H1660 L1745,370 Z" />
        </clipPath>
      </defs>

      <rect
        x={GRID_X}
        y={GRID_Y}
        width={COLS * PITCH_X - (PITCH_X - CW)}
        height={YEARS * PITCH_Y - (PITCH_Y - CH)}
        fill="url(#months)"
      />

      {Array.from({ length: YEARS }, (_, row) => {
        const inRow = Math.max(0, Math.min(COLS, lived - row * COLS));
        if (inRow <= 0) {
          return null;
        }
        const o = row < 18 ? 1 : 1 - 0.7 * memory;
        return (
          <g key={row}>
            <rect
              x={GRID_X}
              y={GRID_Y + row * PITCH_Y}
              width={inRow * PITCH_X - (PITCH_X - CW)}
              height={CH}
              rx={2}
              fill={C.teal}
              opacity={o}
            />
            {[5, 6, 7].map(
              (c) =>
                c < inRow && (
                  <rect
                    key={c}
                    x={GRID_X + c * PITCH_X}
                    y={GRID_Y + row * PITCH_Y}
                    width={CW}
                    height={CH}
                    rx={2}
                    fill={C.accent}
                    opacity={summers}
                  />
                ),
            )}
          </g>
        );
      })}

      {[1, 4, 9, 16, 25, 36, 49, 64].map((yr, i) => {
        const show = Math.min(1, Math.max(0, bands * 8 - i));
        if (show <= 0 || bandFade <= 0.01) {
          return null;
        }
        return (
          <line
            key={yr}
            x1={GRID_X - 8}
            y1={GRID_Y + yr * PITCH_Y - 1.2}
            x2={GRID_X + 470 + 8}
            y2={GRID_Y + yr * PITCH_Y - 1.2}
            stroke={C.accent}
            strokeWidth={5}
            strokeLinecap="round"
            opacity={show * bandFade}
          />
        );
      })}

      {chapter === 1 || chapter === 6 ? (
        <g>
          <circle
            cx={PANEL_X + PANEL_W / 2}
            cy={430}
            r={96}
            fill="none"
            stroke={C.ink}
            strokeWidth={22}
            opacity={0.14}
          />
          <g
            transform={`rotate(${t * 36} ${PANEL_X + PANEL_W / 2} 430)`}
          >
            <circle
              cx={PANEL_X + PANEL_W / 2}
              cy={430}
              r={96}
              fill="none"
              stroke={C.accent}
              strokeWidth={22}
              strokeDasharray={`${Math.PI * 48} ${Math.PI * 144}`}
              strokeLinecap="round"
            />
          </g>
        </g>
      ) : null}

      {chapter === 2 ? (
        <g>
          <circle
            cx={PANEL_X + PANEL_W / 2}
            cy={430}
            r={96}
            fill={C.ink}
            opacity={0.12}
          />
          <path
            d={wedge(PANEL_X + PANEL_W / 2, 430, 96, yearDeg)}
            fill={C.accent}
          />
        </g>
      ) : null}

      {chapter === 3 ? (
        <g>
          {[1, 0.9, 0.75, 0.62, 0.5, 0.4, 0.32, 0.26, 0.2, 0.16].map(
            (v, i) => (
              <rect
                key={i}
                x={PANEL_X + 6 + i * 24}
                y={540 - 380 * v}
                width={16}
                height={380 * v}
                rx={3}
                fill={i === 0 ? C.accent : C.teal}
                opacity={
                  Math.min(1, Math.max(0, memory * 10 - i)) *
                  (i === 0 ? 1 : 0.8)
                }
              />
            ),
          )}
          <line
            x1={PANEL_X}
            y1={542}
            x2={PANEL_X + PANEL_W}
            y2={542}
            stroke={C.ink}
            strokeWidth={5}
          />
        </g>
      ) : null}

      {chapter === 4 ? (
        <g>
          <g clipPath="url(#hourglass)">
            <rect
              x={1650}
              y={200}
              width={190}
              height={170 * (1 - prog(t, beat("28").start, beat("32").end))}
              fill={C.accent}
            />
            <rect
              x={1650}
              y={540 - 170 * prog(t, beat("28").start, beat("32").end)}
              width={190}
              height={170 * prog(t, beat("28").start, beat("32").end)}
              fill={C.accent}
            />
          </g>
          <path
            d="M1660,200 H1830 L1745,370 L1830,540 H1660 L1745,370 Z"
            fill="none"
            stroke={C.ink}
            strokeWidth={8}
            strokeLinejoin="round"
          />
          <circle
            cx={1745}
            cy={398 + ((t * 90) % 76)}
            r={7}
            fill={C.accent}
            opacity={t < beat("32").end ? 0.9 : 0}
          />
        </g>
      ) : null}

      {chapter === 5 ? (
        <g>
          {[
            { label: "FEAR", v: 0.8, at: beat("34").start },
            { label: "AWE", v: 0.9, at: beat("35").start },
            { label: "NEW", v: 0.85, at: beat("36").start },
            { label: "HEAT", v: 0.6, at: beat("38").start },
          ].map((s, i) => {
            const y = 210 + i * 190;
            const p = prog(t, s.at, s.at + 0.8);
            return (
              <g key={s.label} opacity={p}>
                <text
                  x={PANEL_X}
                  y={y}
                  fontFamily="Anton, Impact, sans-serif"
                  fontSize={30}
                  fill={C.ink}
                  letterSpacing={1}
                >
                  {s.label}
                </text>
                <rect
                  x={PANEL_X}
                  y={y + 24}
                  width={PANEL_W}
                  height={16}
                  rx={8}
                  fill={C.ink}
                  opacity={0.14}
                />
                <rect
                  x={PANEL_X}
                  y={y + 24}
                  width={PANEL_W * s.v * p}
                  height={16}
                  rx={8}
                  fill={C.accent}
                />
                <circle
                  cx={PANEL_X + PANEL_W * s.v * p}
                  cy={y + 32}
                  r={14}
                  fill={C.cream}
                  stroke={C.ink}
                  strokeWidth={5}
                />
              </g>
            );
          })}
        </g>
      ) : null}
    </svg>
  );
};
