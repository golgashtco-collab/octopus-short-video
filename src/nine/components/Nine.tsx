import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

/** A price with its left part in the accent colour, centred on the frame. */
const Price: React.FC<{
  left: string;
  right: string;
  y: number;
  opacity: number;
  size?: number;
}> = ({ left, right, y, opacity, size = 190 }) => {
  const w = 0.55 * size;
  const total = (left.length + right.length) * w;
  const x0 = 540 - total / 2;
  return (
    <g opacity={opacity}>
      <text
        x={x0}
        y={y}
        fontFamily={ANTON}
        fontSize={size}
        letterSpacing={-4}
        fill={C.accent}
      >
        {left}
      </text>
      <text
        x={x0 + left.length * w}
        y={y}
        fontFamily={ANTON}
        fontSize={size}
        letterSpacing={-4}
        fill={C.ink}
      >
        {right}
      </text>
    </g>
  );
};

/**
 * Episode 23: the nine at the end of a price. The left digit is all the brain
 * reads, and a 39 dollar shirt can outsell the same shirt at 34.
 */
export const Nine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const toTen = prog(t, beat("04").start, beat("04").start + 0.4, easeOut);
  const nameTag = prog(t, beat("06").start, beat("06").start + 0.5);

  const scene1 =
    prog(t, beat("01").start, beat("01").start + 0.4, easeOut) *
    (1 - prog(t, beat("07").start, beat("07").start + 0.4));
  const scene2 =
    prog(t, beat("07").start, beat("07").start + 0.4, easeOut) *
    (1 - prog(t, beat("13").start, beat("13").start + 0.4));
  const scene3 =
    prog(t, beat("13").start, beat("13").start + 0.4, easeOut) *
    (1 - prog(t, beat("17").start, beat("17").start + 0.4));
  const scene4 = prog(t, beat("17").start, beat("17").start + 0.4, easeOut);

  const grow = prog(t, beat("11").start, beat("11").start + 0.7, easeOut);
  const luxury = prog(t, beat("18").start, beat("18").start + 0.5, easeOut);

  const h39 = 120 + 170 * grow;
  const h34 = 120;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      {/* 01 to 06: the same price, read from the left */}
      {scene1 > 0.01 ? (
        <g opacity={scene1}>
          <Price
            left="$9"
            right=".99"
            y={1180}
            opacity={1 - toTen}
            size={210}
          />
          <Price left="$10" right=".00" y={1180} opacity={toTen} size={210} />
          <text
            x={540}
            y={1330}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={44}
            letterSpacing={2}
            fill={C.ink}
            opacity={0.55}
          >
            NINE — OR TEN
          </text>
          <text
            x={540}
            y={1420}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={52}
            letterSpacing={2}
            fill={C.accent}
            opacity={nameTag}
          >
            THE LEFT-DIGIT EFFECT
          </text>
        </g>
      ) : null}

      {/* 07 to 12: the shop that sold more at 39 than at 34 */}
      {scene2 > 0.01 ? (
        <g opacity={scene2}>
          <text
            x={300}
            y={1010}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={130}
            fill={C.ink}
          >
            $39
          </text>
          <text
            x={780}
            y={1010}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={130}
            fill={C.ink}
            opacity={0.6}
          >
            $34
          </text>
          <rect
            x={190}
            y={1420 - h39}
            width={220}
            height={h39}
            rx={18}
            fill={C.accent}
            opacity={0.9}
          />
          <rect
            x={670}
            y={1420 - h34}
            width={220}
            height={h34}
            rx={18}
            fill={C.ink}
            opacity={0.3}
          />
          <line
            x1={130}
            y1={1420}
            x2={950}
            y2={1420}
            stroke={C.ink}
            strokeWidth={5}
            opacity={0.45}
          />
          <text
            x={300}
            y={1486}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={40}
            letterSpacing={1.4}
            fill={C.accent}
            opacity={grow}
          >
            SOLD MORE
          </text>
          <text
            x={780}
            y={1486}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={40}
            letterSpacing={1.4}
            fill={C.ink}
            opacity={0.5 * grow}
          >
            LESS
          </text>
          <text
            x={540}
            y={1580}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={34}
            letterSpacing={1.6}
            fill={C.ink}
            opacity={0.45}
          >
            THE SAME PRODUCT
          </text>
        </g>
      ) : null}

      {/* 13 to 16: the 99 looks like a sale, and is not one */}
      {scene3 > 0.01 ? (
        <g opacity={scene3}>
          <Price left="$9" right=".99" y={1180} opacity={1} size={210} />
          <text
            x={540}
            y={1330}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={56}
            letterSpacing={2}
            fill={C.ink}
            opacity={0.55}
          >
            LOOKS LIKE A SALE
          </text>
          <text
            x={540}
            y={1420}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={44}
            letterSpacing={2}
            fill={C.accent}
            opacity={prog(t, beat("16").start, beat("16").start + 0.5)}
          >
            IT IS NOT ONE
          </text>
        </g>
      ) : null}

      {/* 17 to the end: luxury drops the nine */}
      {scene4 > 0.01 ? (
        <g opacity={scene4}>
          <text
            x={540}
            y={1180}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={190}
            letterSpacing={-4}
            fill={C.ink}
          >
            $1,200
          </text>
          <text
            x={540}
            y={1300}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={46}
            letterSpacing={2}
            fill={C.accent}
          >
            NO NINE
          </text>
          <text
            x={540}
            y={1420}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={120}
            letterSpacing={-3}
            fill={C.ink}
            opacity={0.4 * luxury}
          >
            $1,199
          </text>
          <line
            x1={300}
            y1={1382}
            x2={300 + 480 * luxury}
            y2={1382}
            stroke={C.accent}
            strokeWidth={8}
            opacity={luxury}
          />
        </g>
      ) : null}
    </svg>
  );
};
