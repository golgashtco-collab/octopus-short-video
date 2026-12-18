import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, prog } from "../../lib";
import { beat } from "../timeline";

/** A glass of water: the whole film is one look at the same glass. */
const GLASS =
  "M392,800 L688,800 L658,1470 C654,1512 620,1532 584,1532 " +
  "L496,1532 C460,1532 426,1512 422,1470 Z";
const WATER =
  "M404,980 L676,980 L652,1468 C648,1504 620,1520 588,1520 " +
  "L492,1520 C460,1520 432,1504 428,1468 Z";

const hex = (cx: number, cy: number, r: number) => {
  const pts: string[] = [];
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k + Math.PI / 6;
    pts.push(
      `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`,
    );
  }
  return `M${pts.join(" L")} Z`;
};

const HALF_HEX = [
  { x: 512, y: 1062 },
  { x: 568, y: 1062 },
  { x: 540, y: 1112 },
];

const Fish: React.FC<{ x: number; y: number; s: number; flip: number; o: number }> = ({
  x,
  y,
  s,
  flip,
  o,
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip} 1)`} opacity={o}>
    <ellipse cx={0} cy={0} rx={1.2 * s} ry={0.6 * s} fill={C.ink} />
    <path
      d={`M${0.95 * s},0 L${1.8 * s},${-0.62 * s} L${1.8 * s},${0.62 * s} Z`}
      fill={C.ink}
    />
  </g>
);

/** Episode 4: why ice floats, and what that does for a lake. */
export const Ice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const grow = prog(t, beat("03").start, beat("04").start + 0.4);
  const expand =
    prog(t, beat("05").start, beat("05").start + 0.6) *
    (1 - prog(t, beat("07").start, beat("07").start + 0.5));
  const dense = prog(t, beat("08").start, beat("09").end);
  const cold = prog(t, beat("10").start, beat("11").start + 0.4);
  const cubeOut = prog(t, beat("13").start, beat("13").start + 0.5);
  const sink = prog(t, beat("13").start + 0.2, beat("13").end);
  const fill =
    prog(t, beat("14").start, beat("15").end) *
    (1 - prog(t, beat("16").start - 0.2, beat("16").start + 0.4));
  const lid = prog(t, beat("16").start - 0.1, beat("16").start + 0.5);
  const wind =
    prog(t, beat("17").start, beat("17").start + 0.5) *
    (1 - prog(t, beat("20").start - 0.4, beat("20").start + 0.4));
  const heat =
    prog(t, beat("17").start + 0.2, beat("17").start + 0.7) *
    (1 - prog(t, beat("20").start - 0.4, beat("20").start + 0.4));
  const sun =
    prog(t, beat("16").start, beat("16").start + 0.6) *
    (1 - prog(t, beat("20").start - 0.6, beat("20").start + 0.3));
  const light = prog(t, beat("18").start, beat("18").start + 0.6);
  const fish = prog(t, beat("19").start, beat("19").start + 0.6);

  const cube = 1 - cubeOut;
  const expandS = 1 + 0.09 * expand;
  const fillY = Math.max(0.015, fill);

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <ellipse cx={540} cy={1562} rx={248} ry={24} fill={C.ink} opacity={0.08} />

      {sun > 0.01 ? (
        <g opacity={sun}>
          <circle cx={820} cy={660} r={46} fill={C.accent} />
          {Array.from({ length: 8 }, (_, j) => {
            const a = (Math.PI / 4) * j + t * 0.2;
            return (
              <line
                key={j}
                x1={820 + Math.cos(a) * 60}
                y1={660 + Math.sin(a) * 60}
                x2={820 + Math.cos(a) * 78}
                y2={660 + Math.sin(a) * 78}
                stroke={C.accent}
                strokeWidth={8}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ) : null}

      <path d={GLASS} fill={C.paper} stroke={C.ink} strokeWidth={10} />

      {fill < 0.99 ? <path d={WATER} fill={C.teal} /> : null}
      <path d={WATER} fill={C.cream} opacity={0.12} />
      {sink > 0.01 ? (
        <rect
          x={505}
          y={840 + 590 * sink}
          width={70}
          height={70}
          rx={12}
          fill={C.ink}
          opacity={
            sink *
            (1 - prog(t, beat("16").start, beat("16").start + 0.5))
          }
        />
      ) : null}
      {fill > 0.01 ? (
        <g
          transform={`translate(540 1520) scale(1 ${fillY}) translate(-540 -1520)`}
          opacity={1 - prog(t, beat("16").start, beat("16").start + 0.5)}
        >
          <path d={WATER} fill={C.cream} />
        </g>
      ) : null}

      {cube > 0.01 ? (
        <g opacity={cube}>
          <g
            transform={`translate(540 1080) scale(${expandS}) translate(-540 -1080)`}
          >
            <rect
              x={455}
              y={950}
              width={170}
              height={250}
              rx={22}
              fill={C.cream}
              stroke={C.ink}
              strokeWidth={8}
            />
            <path
              d="M455,980 L625,980 L625,1178 C625,1190 615,1200 603,1200 L477,1200 C465,1200 455,1190 455,1178 Z"
              fill={C.teal}
              opacity={0.32}
            />
            {grow > 0.01 ? (
              <g
                transform={`translate(540 1070) rotate(${t * 6}) translate(-540 -1070)`}
              >
                {HALF_HEX.map((h, j) => (
                  <path
                    key={j}
                    d={hex(h.x, h.y, 24)}
                    fill="none"
                    stroke={C.ink}
                    strokeWidth={5}
                    opacity={grow * 0.9}
                  />
                ))}
              </g>
            ) : null}
          </g>
          <line
            x1={404}
            y1={980}
            x2={676}
            y2={980}
            stroke={C.ink}
            strokeWidth={6}
          />
          {expand > 0.01 ? (
            <g opacity={expand} stroke={C.ink} strokeWidth={10} strokeLinecap="round" fill="none">
              <path d={`M${404 - 26 * expand},1060 L${404 - 46 * expand},1080 L${404 - 26 * expand},1100`} />
              <path d={`M${676 + 26 * expand},1060 L${676 + 46 * expand},1080 L${676 + 26 * expand},1100`} />
            </g>
          ) : null}
        </g>
      ) : null}

      {dense > 0.01 ? (
        <circle
          cx={432}
          cy={1000 + 450 * dense}
          r={21}
          fill={C.accent}
          opacity={dense * (1 - prog(t, beat("12").start, beat("12").start + 0.6))}
        />
      ) : null}
      {cold > 0.01 ? (
        <circle
          cx={650}
          cy={1420 - 400 * cold}
          r={17}
          fill={C.cream}
          stroke={C.ink}
          strokeWidth={5}
          opacity={cold * (1 - prog(t, beat("12").start, beat("12").start + 0.6))}
        />
      ) : null}

      {lid > 0.01 ? (
        <g opacity={lid}>
          <rect
            x={404}
            y={948}
            width={272}
            height={62}
            rx={16}
            fill={C.cream}
            stroke={C.ink}
            strokeWidth={8}
          />
          {wind > 0.01 ? (
            <g
              opacity={wind}
              fill="none"
              stroke={C.ink}
              strokeWidth={7}
              strokeLinecap="round"
            >
              <path
                d={`M250,${930 + Math.sin(t * 2.2) * 6} q 22,-16 44,0 t 44,0 t 44,0`}
              />
              <path
                d={`M270,${900 + Math.cos(t * 2.4) * 6} q 22,-14 44,0 t 44,0`}
                opacity={0.7}
              />
            </g>
          ) : null}
          {heat > 0.01 ? (
            <g opacity={heat}>
              {[0, 1, 2].map((j) => (
                <circle
                  key={j}
                  cx={468 + j * 72}
                  cy={1090 - 14 * Math.sin(t * 2.6 + j)}
                  r={9}
                  fill={C.accent}
                />
              ))}
            </g>
          ) : null}
        </g>
      ) : null}

      {light > 0.01 ? (
        <g
          opacity={light}
          stroke={C.accent}
          strokeWidth={6}
          strokeDasharray="26 22"
          strokeDashoffset={-t * 60}
        >
          <line x1={790} y1={706} x2={560} y2={1010} />
          <line x1={800} y1={706} x2={610} y2={1010} />
          <line x1={812} y1={710} x2={540} y2={1000} opacity={0.7} />
        </g>
      ) : null}

      {fish > 0.01 ? (
        <g>
          <Fish
            x={470 + Math.sin(t * 1.4) * 14}
            y={1290 + Math.sin(t * 2.1) * 8}
            s={30}
            flip={1}
            o={fish}
          />
          <Fish
            x={610 + Math.sin(t * 1.2 + 2) * 16}
            y={1370 + Math.cos(t * 1.9) * 8}
            s={24}
            flip={-1}
            o={fish * 0.85}
          />
        </g>
      ) : null}
    </svg>
  );
};
