import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

/** Twenty-five pixels to the dollar, measured up from the counter. */
const SCALE = 25;
const BASE = 600;

type Card = { at: string; value: string; label: string };

/** The words the film keeps: the five numbers on the wall. */
const CARD_LIST: readonly Card[] = [
  { at: "12", value: "REVENUE", label: "THE MONEY THAT COMES IN" },
  { at: "20", value: "GROSS MARGIN", label: "PRICE MINUS WHAT THE PRODUCT COSTS" },
  { at: "29", value: "FIXED COSTS", label: "THE BILLS THAT ARRIVE WHETHER YOU SELL OR NOT" },
  { at: "39", value: "BREAK-EVEN", label: "THE CUPS THAT PAY THE RENT" },
  { at: "75", value: "COMMISSION", label: "THE THIRTY PERCENT THE APP KEEPS" },
  { at: "90", value: "ELASTICITY", label: "HOW MUCH VOLUME A PRICE CHANGE COSTS" },
  { at: "104", value: "CAC", label: "WHAT ONE NEW CUSTOMER COSTS TO FIND" },
  { at: "109", value: "LIFETIME VALUE", label: "WHAT ONE CUSTOMER IS WORTH IN A YEAR" },
];

const CARDS: readonly (Card & { start: number })[] = CARD_LIST.map((card) => ({
  ...card,
  start: beat(card.at).start,
})).sort((a, b) => a.start - b.start);

/** Anton is narrow: this keeps a word inside the column it is given. */
const fit = (text: string, width: number, cap: number) =>
  Math.min(cap, Math.floor(width / (0.55 * Math.max(1, text.length))));

type Sale = {
  x: number;
  name: string;
  price: number;
  product: number;
  commission: number;
  packaging: number;
};

/** One product: its price line, the costs stacked on it, and what is left. */
const Bar: React.FC<Sale> = ({
  x,
  name,
  price,
  product,
  commission,
  packaging,
}) => {
  const w = 150;
  const stack = product + commission + packaging;
  const stackTop = BASE - stack * SCALE;
  const priceY = BASE - price * SCALE;
  const profit = price - stack;
  const positive = profit >= 0;

  return (
    <g>
      <line
        x1={x - 16}
        y1={BASE}
        x2={x + w + 16}
        y2={BASE}
        stroke={C.ink}
        strokeWidth={4}
        opacity={0.4}
      />
      <rect
        x={x}
        y={BASE - product * SCALE}
        width={w}
        height={product * SCALE}
        fill={C.ink}
        opacity={0.45}
      />
      {commission > 0.01 ? (
        <rect
          x={x}
          y={BASE - (product + commission) * SCALE}
          width={w}
          height={commission * SCALE}
          fill={C.ink}
          opacity={0.26}
        />
      ) : null}
      {packaging > 0.01 ? (
        <rect
          x={x}
          y={BASE - (product + commission + packaging) * SCALE}
          width={w}
          height={packaging * SCALE}
          fill={C.ink}
          opacity={0.14}
        />
      ) : null}
      {positive ? (
        <rect
          x={x}
          y={stackTop}
          width={w}
          height={Math.max(0, priceY - stackTop)}
          fill={C.teal}
          opacity={0.85}
        />
      ) : (
        <rect
          x={x}
          y={priceY}
          width={w}
          height={Math.max(0, stackTop - priceY)}
          fill={C.accent}
        />
      )}
      <line
        x1={x - 16}
        y1={priceY}
        x2={x + w + 16}
        y2={priceY}
        stroke={C.ink}
        strokeWidth={6}
      />
      <text
        x={x + w / 2}
        y={BASE + 44}
        textAnchor="middle"
        fontFamily={ANTON}
        fontSize={26}
        letterSpacing={1.2}
        fill={C.ink}
        opacity={0.85}
      >
        {name}
      </text>
      <text
        x={x + w / 2}
        y={BASE + 76}
        textAnchor="middle"
        fontFamily={ANTON}
        fontSize={24}
        letterSpacing={1.2}
        fill={positive ? C.teal : C.accent}
      >
        {`${positive ? "+" : "−"}${Math.abs(profit).toFixed(2)}`}
      </text>
    </g>
  );
};

/**
 * Episode 20: one juice bar, two products, and the five numbers that decide
 * whether the bestseller pays the rent or eats it.
 */
export const Scoreboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let current: Card | null = null;
  for (const card of CARDS) {
    if (card.start <= t) {
      current = card;
    }
  }

  const app = prog(t, beat("72").start, beat("76").start, easeOut);
  const priceUp = prog(t, beat("87").start, beat("92").start, easeOut);
  const juicePrice = 5 + priceUp;
  const breakEven = prog(t, beat("95").start, beat("95").start + 0.6, easeOut);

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
          ONE CUP, ONE PRICE
        </text>

        <Bar
          x={1130}
          name="JUICE"
          price={juicePrice}
          product={3.1}
          commission={juicePrice * 0.3 * app}
          packaging={0.5 * app}
        />
        <Bar
          x={1320}
          name="BOX"
          price={12}
          product={4.2}
          commission={12 * 0.3 * app}
          packaging={0.5 * app}
        />

        <text
          x={1580}
          y={300}
          fontFamily={ANTON}
          fontSize={24}
          letterSpacing={1.4}
          fill={C.ink}
          opacity={0.5}
        >
          CUPS A DAY
        </text>
        <text
          x={1580}
          y={430}
          fontFamily={ANTON}
          fontSize={150}
          letterSpacing={-2}
          fill={C.ink}
          opacity={1 - breakEven}
        >
          70
        </text>
        <text
          x={1580}
          y={430}
          fontFamily={ANTON}
          fontSize={150}
          letterSpacing={-2}
          fill={C.accent}
          opacity={breakEven}
        >
          46
        </text>
        <text
          x={1580}
          y={480}
          fontFamily={ANTON}
          fontSize={26}
          letterSpacing={1.2}
          fill={C.ink}
          opacity={0.7}
        >
          TO BREAK EVEN
        </text>
        <text
          x={1580}
          y={524}
          fontFamily={ANTON}
          fontSize={20}
          letterSpacing={1.2}
          fill={C.ink}
          opacity={0.42}
        >
          4,000 ÷ MARGIN ÷ 30
        </text>
        <text
          x={1580}
          y={640}
          fontFamily={ANTON}
          fontSize={20}
          letterSpacing={1.2}
          fill={C.ink}
          opacity={0.42}
        >
          INGREDIENTS · COMMISSION · BAG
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
