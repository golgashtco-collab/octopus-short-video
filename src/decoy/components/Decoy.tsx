import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

/** One subscription row: label on the left, price on the right. */
const Card: React.FC<{
  y: number;
  label: string;
  price: string;
  opacity: number;
  dim: number;
  target: number;
  pct: number;
  showPct: number;
  bar: number;
  barColour: string;
  strike: number;
}> = ({
  y,
  label,
  price,
  opacity,
  dim,
  target,
  pct,
  showPct,
  bar,
  barColour,
  strike,
}) => (
  <g transform={`translate(0 ${y})`} opacity={opacity * (1 - 0.5 * dim)}>
    <rect
      x={120}
      y={0}
      width={840}
      height={150}
      rx={24}
      fill={C.ink}
      fillOpacity={0.04}
      stroke={target > 0.5 ? C.accent : C.ink}
      strokeOpacity={target > 0.5 ? 1 : 0.16}
      strokeWidth={target > 0.5 ? 6 : 3}
    />
    {showPct > 0.02 && pct > 0.5 ? (
      <rect
        x={128}
        y={8}
        width={(824 * pct * showPct) / 100}
        height={134}
        rx={18}
        fill={barColour}
        opacity={bar}
      />
    ) : null}
    <text
      x={168}
      y={94}
      fontFamily={ANTON}
      fontSize={42}
      letterSpacing={1.2}
      fill={C.ink}
    >
      {label}
    </text>
    {strike > 0.02 ? (
      <line
        x1={164}
        y1={80}
        x2={168 + 20 * label.length * strike}
        y2={80}
        stroke={C.accent}
        strokeWidth={6}
      />
    ) : null}
    <text
      x={920}
      y={94}
      textAnchor="end"
      fontFamily={ANTON}
      fontSize={56}
      letterSpacing={-1}
      fill={C.ink}
    >
      {price}
    </text>
    {showPct > 0.02 ? (
      <text
        x={920}
        y={136}
        textAnchor="end"
        fontFamily={ANTON}
        fontSize={34}
        letterSpacing={1}
        fill={C.accent}
        opacity={showPct}
      >
        {`${Math.round(pct)}%`}
      </text>
    ) : null}
  </g>
);

/** One cinema box, standing on the same counter. */
const Box: React.FC<{
  x: number;
  w: number;
  h: number;
  bottom: number;
  price: string;
  name: string;
  opacity: number;
  mark: number;
}> = ({ x, w, h, bottom, price, name, opacity, mark }) => (
  <g opacity={opacity}>
    <rect
      x={x}
      y={bottom - h}
      width={w}
      height={h}
      rx={16}
      fill={C.ink}
      fillOpacity={0.06}
      stroke={C.ink}
      strokeWidth={6}
    />
    <rect
      x={x + 10}
      y={bottom - h + 14}
      width={w - 20}
      height={26}
      rx={8}
      fill={C.accent}
      opacity={0.5}
    />
    <text
      x={x + w / 2}
      y={bottom - h - 18}
      textAnchor="middle"
      fontFamily={ANTON}
      fontSize={26}
      letterSpacing={1.2}
      fill={C.ink}
      opacity={0.55}
    >
      {name}
    </text>
    <text
      x={x + w / 2}
      y={bottom + 62}
      textAnchor="middle"
      fontFamily={ANTON}
      fontSize={52}
      fill={C.ink}
    >
      {price}
    </text>
    {mark > 0.02 ? (
      <rect
        x={x - 12}
        y={bottom - h - 12}
        width={w + 24}
        height={h + 24}
        rx={22}
        fill="none"
        stroke={C.accent}
        strokeWidth={6}
        strokeDasharray="14 12"
        opacity={mark}
      />
    ) : null}
  </g>
);

/**
 * Episode 22: the decoy price. Three subscriptions, one of them never bought,
 * and the cinema sizes that do the same job.
 */
export const Decoy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const subs =
    prog(t, beat("03").start, beat("03").start + 0.5) *
    (1 - prog(t, beat("17").start, beat("17").start + 0.5));
  const cinema = prog(t, beat("17").start, beat("17").start + 0.5);

  const aA = prog(t, beat("04").start, beat("04").start + 0.4, easeOut);
  const aB = prog(t, beat("05").start, beat("05").start + 0.4, easeOut);
  const aC = prog(t, beat("06").start, beat("06").start + 0.4, easeOut);

  const decoyMark = prog(t, beat("07").start, beat("07").start + 0.5);
  const targetMark = prog(t, beat("09").start, beat("09").start + 0.5);
  const showPct = prog(t, beat("11").start, beat("11").start + 0.5);
  const removeB = prog(t, beat("13").start, beat("13").start + 0.6, easeOut);
  const swap = prog(t, beat("13").start, beat("14").start, easeOut);

  const webPct = 16 + 52 * swap;
  const bothPct = 84 - 52 * swap;

  const cinemaPct = Math.max(
    0,
    prog(t, beat("17").start, beat("17").start + 0.5, easeOut),
  );
  const mediumMark = prog(t, beat("18").start, beat("18").start + 0.5);
  const largeMark = prog(t, beat("18").start, beat("18").start + 0.5);

  return (
    <>
      <svg
        viewBox="0 0 1080 1920"
        width={1080}
        height={1920}
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        {subs > 0.01 ? (
          <g opacity={subs}>
            <text
              x={120}
              y={742}
              fontFamily={ANTON}
              fontSize={30}
              letterSpacing={1.5}
              fill={C.ink}
              opacity={0.5}
            >
              THREE SUBSCRIPTIONS
            </text>
            <Card
              y={780}
              label="WEB ONLY"
              price="$59"
              opacity={aA}
              dim={0}
              target={0}
              pct={webPct}
              showPct={showPct}
              bar={0.14}
              barColour={C.ink}
              strike={0}
            />
            <g
              opacity={1 - removeB}
              transform={`translate(0 ${-174 * removeB})`}
            >
              <Card
                y={954}
                label="PRINT ONLY"
                price="$125"
                opacity={aB}
                dim={decoyMark}
                target={0}
                pct={0}
                showPct={showPct}
                bar={0.12}
                barColour={C.ink}
                strike={decoyMark}
              />
            </g>
            <Card
              y={1128 - 174 * removeB}
              label="PRINT + WEB"
              price="$125"
              opacity={aC}
              dim={0}
              target={targetMark}
              pct={bothPct}
              showPct={showPct}
              bar={0.2}
              barColour={C.accent}
              strike={0}
            />
          </g>
        ) : null}

        {cinema > 0.01 ? (
          <g opacity={cinema * cinemaPct}>
            <line
              x1={150}
              y1={1400}
              x2={940}
              y2={1400}
              stroke={C.ink}
              strokeWidth={5}
              opacity={0.4}
            />
            <Box
              x={190}
              w={150}
              h={110}
              bottom={1400}
              price="$3"
              name="SMALL"
              opacity={1}
              mark={0}
            />
            <Box
              x={452}
              w={175}
              h={175}
              bottom={1400}
              price="$6.50"
              name="MEDIUM"
              opacity={1 - 0.35 * mediumMark}
              mark={mediumMark}
            />
            <Box
              x={740}
              w={200}
              h={250}
              bottom={1400}
              price="$7"
              name="LARGE"
              opacity={1}
              mark={largeMark}
            />
            <text
              x={540}
              y={1560}
              textAnchor="middle"
              fontFamily={ANTON}
              fontSize={32}
              letterSpacing={1.4}
              fill={C.accent}
              opacity={mediumMark * 0.9}
            >
              THE MEDIUM IS THE DECOY
            </text>
          </g>
        ) : null}
      </svg>
    </>
  );
};
