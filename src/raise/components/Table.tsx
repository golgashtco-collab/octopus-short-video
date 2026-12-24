import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

type Card = { at: string; value: string; label: string };

/** The words the film keeps: what the company is worth, and who owns it. */
const CARD_LIST: readonly Card[] = [
  { at: "18", value: "PRE-MONEY", label: "THE VALUE BEFORE THE CHEQUE" },
  { at: "20", value: "POST-MONEY", label: "THE VALUE AFTER IT" },
  { at: "32", value: "CAP TABLE", label: "WHO OWNS WHAT, ON ONE PAGE" },
  { at: "47", value: "OPTION POOL", label: "SHARES FOR THE PEOPLE YOU HIRE" },
  { at: "64", value: "TERM SHEET", label: "SHORT, AND IT DECIDES THE REST" },
  { at: "71", value: "LIQUIDATION PREFERENCE", label: "THE INVESTOR IS PAID BACK FIRST" },
  { at: "78", value: "PARTICIPATING", label: "MONEY BACK, AND A SHARE OF THE REST" },
  { at: "88", value: "BOARD SEAT", label: "A CHAIR WHERE THE BIG DECISIONS ARE MADE" },
  { at: "93", value: "PROTECTIVE PROVISIONS", label: "THE VETO LIST YOU SIGNED" },
  { at: "100", value: "PRO-RATA", label: "THE RIGHT TO BUY MORE NEXT ROUND" },
  { at: "142", value: "CLEAN TERM SHEET", label: "ONE CLASS, ONE PRICE, NO SURPRISES" },
];

const CARDS: readonly (Card & { start: number })[] = CARD_LIST.map((card) => ({
  ...card,
  start: beat(card.at).start,
})).sort((a, b) => a.start - b.start);

/** Anton is narrow: this keeps a word inside the column it is given. */
const fit = (text: string, width: number, cap: number) =>
  Math.min(cap, Math.floor(width / (0.55 * Math.max(1, text.length))));

/** The doughnut: one circle, cut into the slices of the cap table. */
const CHART = { x: 1700, y: 404, r: 112, w: 42 };
const RING = 2 * Math.PI * CHART.r;

/**
 * Episode 19: a roastery, a cheque for ten percent, and the page of terms that
 * decides who is paid first when the company is sold.
 */
export const Table: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let current: Card | null = null;
  for (const card of CARDS) {
    if (card.start <= t) {
      current = card;
    }
  }

  const seed = 10 * prog(t, beat("29").start, beat("33").start, easeOut);
  const pool = 10 * prog(t, beat("47").start, beat("50").start, easeOut);
  const series = 20 * prog(t, beat("52").start, beat("55").start, easeOut);
  const founder = Math.max(0, 100 - seed - pool - series);

  const slices = [
    { key: "you", label: "YOU", share: founder, colour: C.ink, opacity: 1 },
    {
      key: "pool",
      label: "OPTION POOL",
      share: pool,
      colour: C.ink,
      opacity: 0.32,
    },
    { key: "seed", label: "SEED", share: seed, colour: C.accent, opacity: 1 },
    {
      key: "series",
      label: "SERIES A",
      share: series,
      colour: C.teal,
      opacity: 1,
    },
  ];

  const pop = current
    ? prog(t, current.start, current.start + 0.5, easeOut)
    : 0;

  let acc = 0;
  const arcs = slices.map((slice) => {
    const dash = (RING * slice.share) / 100;
    const offset = (RING * acc) / 100;
    acc += slice.share;
    return { ...slice, dash, offset };
  });

  return (
    <>
      <svg
        viewBox="0 0 1920 1080"
        width={1920}
        height={1080}
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        <rect
          x={1094}
          y={196}
          width={768}
          height={480}
          rx={26}
          fill={C.ink}
          fillOpacity={0.04}
          stroke={C.ink}
          strokeOpacity={0.1}
          strokeWidth={2}
        />
        <text
          x={1130}
          y={240}
          fontFamily={ANTON}
          fontSize={26}
          letterSpacing={1.5}
          fill={C.ink}
          opacity={0.5}
        >
          THE CAP TABLE
        </text>

        {/* the circle the company is cut into */}
        <circle
          cx={CHART.x}
          cy={CHART.y}
          r={CHART.r}
          fill="none"
          stroke={C.ink}
          strokeOpacity={0.08}
          strokeWidth={CHART.w}
        />
        {arcs.map((slice) =>
          slice.share > 0.05 ? (
            <circle
              key={slice.key}
              cx={CHART.x}
              cy={CHART.y}
              r={CHART.r}
              fill="none"
              stroke={slice.colour}
              strokeOpacity={slice.opacity}
              strokeWidth={CHART.w}
              strokeDasharray={`${slice.dash} ${RING - slice.dash}`}
              strokeDashoffset={-slice.offset}
              transform={`rotate(-90 ${CHART.x} ${CHART.y})`}
            />
          ) : null,
        )}
        <text
          x={CHART.x}
          y={CHART.y + 10}
          textAnchor="middle"
          fontFamily={ANTON}
          fontSize={22}
          letterSpacing={1.2}
          fill={C.ink}
          opacity={0.5}
        >
          THE COMPANY
        </text>

        {/* who owns which slice, as a number */}
        {slices.map((slice, i) => {
          const y = 330 + i * 54;
          return (
            <g key={`l${slice.key}`}>
              <rect
                x={1130}
                y={y - 24}
                width={28}
                height={28}
                rx={5}
                fill={slice.colour}
                opacity={slice.opacity}
              />
              <text
                x={1174}
                y={y}
                fontFamily={ANTON}
                fontSize={28}
                letterSpacing={1.2}
                fill={C.ink}
                opacity={slice.share > 0.5 ? 0.9 : 0.35}
              >
                {`${slice.label}  ${Math.round(slice.share)}%`}
              </text>
            </g>
          );
        })}
        <text
          x={1130}
          y={636}
          fontFamily={ANTON}
          fontSize={22}
          letterSpacing={1.2}
          fill={C.ink}
          opacity={0.45}
        >
          WHO OWNS THE COMPANY, TODAY
        </text>
      </svg>

      {current ? (
        <div
          style={{
            position: "absolute",
            left: 1104,
            top: 700,
            width: 748,
            opacity: pop,
            translate: `0px ${(1 - pop) * 26}px`,
          }}
        >
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 24,
              letterSpacing: "0.12em",
              color: C.ink,
              opacity: 0.5,
            }}
          >
            THE TERM
          </div>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: fit(current.value, 730, 96),
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              color: C.accent,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              marginTop: 14,
            }}
          >
            {current.value}
          </div>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: fit(current.label, 730, 30),
              lineHeight: 1.05,
              letterSpacing: "0.02em",
              color: C.ink,
              opacity: 0.7,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              marginTop: 12,
            }}
          >
            {current.label}
          </div>
        </div>
      ) : null}
    </>
  );
};
