import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeInOut, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

/** The chart: sixteen weeks across, dollars up the side. */
const LEFT = 1150;
const RIGHT = 1830;
const ZERO = 520;
const PER_K = 11;
const WEEKS = 16;

type Card = { at: string; value: string; label: string };

/** The words the film keeps: the two ledgers and the gap between them. */
const CARD_LIST: readonly Card[] = [
  { at: "15", value: "PROFIT", label: "A SCORE FOR A PERIOD" },
  { at: "34", value: "RECEIVABLE", label: "MONEY YOUR CUSTOMER OWES YOU" },
  { at: "51", value: "PAYABLE", label: "MONEY YOU OWE YOUR SUPPLIER" },
  { at: "70", value: "WORKING CAPITAL", label: "THE CASH YOU NEED TO SURVIVE THE GAP" },
  { at: "78", value: "CASH CYCLE", label: "HOW LONG YOUR MONEY TAKES TO COME BACK" },
  { at: "101", value: "13-WEEK FORECAST", label: "WHAT COMES IN, WHAT MUST GO OUT" },
  { at: "115", value: "2/10 NET 60", label: "TWO PERCENT FOR FIFTY DAYS EARLIER" },
  { at: "128", value: "FACTORING", label: "SELLING TOMORROW'S CASH TODAY" },
];

const CARDS: readonly (Card & { start: number })[] = CARD_LIST.map((card) => ({
  ...card,
  start: beat(card.at).start,
})).sort((a, b) => a.start - b.start);

/** Anton is narrow: this keeps a word inside the column it is given. */
const fit = (text: string, width: number, cap: number) =>
  Math.min(cap, Math.floor(width / (0.55 * Math.max(1, text.length))));

/** Cash in thousands, week by week: out at 2.125, in at 2.5 from week nine. */
const cashAt = (w: number) =>
  14 - 2.125 * w + (w >= 9 ? 2.5 * (w - 8) : 0);
/** Profit in thousands: a steady 0.375 a week, no matter what the bank says. */
const profitAt = (w: number) => 0.375 * w;

const point = (w: number, k: number) => {
  const x = LEFT + ((RIGHT - LEFT) * w) / WEEKS;
  const y = ZERO - k * PER_K;
  return `${x.toFixed(1)},${y.toFixed(1)}`;
};

const path = (fn: (w: number) => number, upto: number) => {
  const pts: string[] = [];
  for (let w = 0; w <= upto + 0.001; w += 0.25) {
    pts.push(point(w, fn(w)));
  }
  return pts.join(" ");
};

/**
 * Episode 21: a profitable bakery, a sixty-day invoice, and the line that goes
 * under zero while the profit line keeps climbing.
 */
export const Flow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let current: Card | null = null;
  for (const card of CARDS) {
    if (card.start <= t) {
      current = card;
    }
  }

  const reveal =
    prog(t, beat("15").start, beat("98").start, easeInOut) * WEEKS;
  const dip = prog(t, beat("85").start, beat("98").start, easeOut);
  const pop = current
    ? prog(t, current.start, current.start + 0.5, easeOut)
    : 0;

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
          PROFIT AND CASH, WEEK BY WEEK
        </text>

        {/* the grid and the line the bank watches */}
        {[0, 4, 8, 12, 16].map((w) => (
          <line
            key={`g${w}`}
            x1={LEFT + ((RIGHT - LEFT) * w) / WEEKS}
            y1={330}
            x2={LEFT + ((RIGHT - LEFT) * w) / WEEKS}
            y2={580}
            stroke={C.ink}
            strokeWidth={2}
            opacity={0.08}
          />
        ))}
        <line
          x1={LEFT}
          y1={ZERO}
          x2={RIGHT}
          y2={ZERO}
          stroke={C.ink}
          strokeWidth={3}
          strokeDasharray="10 10"
          opacity={0.35}
        />
        <text
          x={LEFT - 8}
          y={ZERO + 7}
          textAnchor="end"
          fontFamily={ANTON}
          fontSize={20}
          fill={C.ink}
          opacity={0.45}
        >
          0
        </text>
        <text
          x={LEFT - 8}
          y={ZERO - 16 * PER_K + 7}
          textAnchor="end"
          fontFamily={ANTON}
          fontSize={20}
          fill={C.ink}
          opacity={0.45}
        >
          16K
        </text>
        <text
          x={RIGHT}
          y={608}
          textAnchor="end"
          fontFamily={ANTON}
          fontSize={20}
          letterSpacing={1.2}
          fill={C.ink}
          opacity={0.45}
        >
          WEEKS
        </text>

        {/* the cash line: it dips under zero while the profit line climbs */}
        {reveal > 0.2 ? (
          <polyline
            points={path(cashAt, Math.min(WEEKS, reveal))}
            fill="none"
            stroke={C.accent}
            strokeWidth={7}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ) : null}
        {reveal > 0.2 ? (
          <polyline
            points={path(profitAt, Math.min(WEEKS, reveal))}
            fill="none"
            stroke={C.teal}
            strokeWidth={5}
            strokeDasharray="14 10"
            strokeLinejoin="round"
          />
        ) : null}

        <text
          x={RIGHT - 4}
          y={ZERO - 4 * PER_K}
          textAnchor="end"
          fontFamily={ANTON}
          fontSize={22}
          letterSpacing={1.2}
          fill={C.teal}
          opacity={reveal >= 15 ? 0.9 : 0}
        >
          PROFIT
        </text>
        <text
          x={RIGHT - 4}
          y={ZERO + 34}
          textAnchor="end"
          fontFamily={ANTON}
          fontSize={22}
          letterSpacing={1.2}
          fill={C.accent}
          opacity={dip > 0.2 ? dip : 0}
        >
          CASH
        </text>
        <text
          x={LEFT + ((RIGHT - LEFT) * 8) / WEEKS}
          y={ZERO + 62}
          textAnchor="middle"
          fontFamily={ANTON}
          fontSize={22}
          letterSpacing={1.2}
          fill={C.accent}
          opacity={dip * 0.9}
        >
          THE FRIDAY IT BOUNCES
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
