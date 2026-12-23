import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

type Card = { at: string; value: string; label: string };

/** The words the film keeps: the deal, the two pots, the lock and the page. */
const CARD_LIST: readonly Card[] = [
  { at: "06", value: "50 / 50", label: "HALF THE SHARES EACH" },
  { at: "32", value: "SALARY", label: "PAY FOR THE WORK — PAID FIRST" },
  { at: "46", value: "DIVIDEND", label: "PAID FOR THE SHARE YOU OWN" },
  { at: "72", value: "DEADLOCK", label: "A DECISION LOCKED SHUT" },
  { at: "89", value: "DECISION RIGHTS", label: "WHO DECIDES WHAT" },
  { at: "140", value: "BUY-SELL", label: "PRICE, PAYMENT AND EXIT — AGREED" },
  { at: "151", value: "VALUER", label: "AN INDEPENDENT PRICE, ACCEPTED" },
];

const CARDS: readonly (Card & { start: number })[] = CARD_LIST.map((card) => ({
  ...card,
  start: beat(card.at).start,
})).sort((a, b) => a.start - b.start);

/** Anton is narrow: this keeps a word inside the column it is given. */
const fit = (text: string, width: number, cap: number) =>
  Math.min(cap, Math.floor(width / (0.55 * Math.max(1, text.length))));

/** The food truck, drawn once and placed twice. */
const Truck: React.FC<{
  x: number;
  y: number;
  s: number;
  opacity?: number;
}> = ({ x, y, s, opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
    <rect
      x={0}
      y={40}
      width={230}
      height={90}
      rx={16}
      fill={C.paper}
      stroke={C.ink}
      strokeWidth={8}
    />
    <rect
      x={122}
      y={58}
      width={82}
      height={46}
      rx={6}
      fill={C.ink}
      fillOpacity={0.07}
      stroke={C.ink}
      strokeWidth={5}
    />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect
        key={`a${i}`}
        x={12 + i * 42}
        y={20}
        width={30}
        height={20}
        rx={4}
        fill={i % 2 === 0 ? C.accent : C.ink}
        opacity={0.85}
      />
    ))}
    <circle cx={56} cy={140} r={24} fill={C.paper} stroke={C.ink} strokeWidth={8} />
    <circle
      cx={182}
      cy={140}
      r={24}
      fill={C.paper}
      stroke={C.ink}
      strokeWidth={8}
    />
    <circle cx={56} cy={140} r={7} fill={C.ink} />
    <circle cx={182} cy={140} r={7} fill={C.ink} />
  </g>
);

/** A pot that fills from the bottom, grey while the money is still mixed. */
const Pot: React.FC<{
  x: number;
  level: number;
  tint: number;
  colour: string;
  name: string;
  caption: string;
}> = ({ x, level, tint, colour, name, caption }) => {
  const w = 120;
  const top = 300;
  const h = 300;
  const fill = h * level;
  return (
    <g>
      <rect
        x={x}
        y={top}
        width={w}
        height={h}
        rx={18}
        fill={C.ink}
        fillOpacity={0.04}
        stroke={C.ink}
        strokeOpacity={0.55}
        strokeWidth={4}
      />
      {fill > 1 ? (
        <>
          <rect
            x={x + 8}
            y={top + h - fill + 8}
            width={w - 16}
            height={Math.max(0, fill - 16)}
            rx={12}
            fill={C.ink}
            opacity={0.22 * (1 - tint)}
          />
          <rect
            x={x + 8}
            y={top + h - fill + 8}
            width={w - 16}
            height={Math.max(0, fill - 16)}
            rx={12}
            fill={colour}
            opacity={0.9 * tint}
          />
        </>
      ) : null}
      {[1, 2, 3, 4].map((i) => (
        <line
          key={`t${i}`}
          x1={x + 12}
          y1={top + (h * i) / 5}
          x2={x + 34}
          y2={top + (h * i) / 5}
          stroke={C.ink}
          strokeWidth={3}
          opacity={0.18}
        />
      ))}
      <text
        x={x + w / 2}
        y={top + h + 40}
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
        y={top + h + 68}
        textAnchor="middle"
        fontFamily={ANTON}
        fontSize={19}
        letterSpacing={1.2}
        fill={C.ink}
        opacity={0.45}
      >
        {caption}
      </text>
    </g>
  );
};

/**
 * Episode 18: one food truck, two friends, and the four pages that keep them
 * friends. The panel shows the cash box splitting into salary and dividend.
 */
export const Ledger: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let current: Card | null = null;
  for (const card of CARDS) {
    if (card.start <= t) {
      current = card;
    }
  }

  const cash = prog(t, beat("06").start, beat("14").start, easeOut);
  const grow = prog(t, beat("100").start, beat("108").start, easeOut);
  const level = Math.min(0.9, 0.52 * cash + 0.36 * grow);
  const salTint = prog(t, beat("29").start, beat("36").start, easeOut);
  const divTint = prog(t, beat("43").start, beat("50").start, easeOut);

  const feed =
    prog(t, beat("05").start, beat("08").start, easeOut) *
    (1 - prog(t, beat("155").start, beat("155").start + 0.6));
  const second =
    prog(t, beat("98").start, beat("101").start, easeOut) *
    (1 - prog(t, beat("155").start, beat("155").start + 0.6));
  const locked =
    prog(t, beat("72").start, beat("73").start, easeOut) *
    (1 - prog(t, beat("85").start, beat("86").start, easeOut));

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
          ONE TRUCK, TWO POTS
        </text>

        {/* the counter, running from the truck to the two pots */}
        {feed > 0.01
          ? [
              "M 1390 400 C 1440 400 1452 350 1512 302",
              "M 1390 400 C 1470 400 1640 360 1672 302",
            ].map((d, i) => (
              <path
                key={`f${i}`}
                d={d}
                fill="none"
                stroke={C.accent}
                strokeWidth={3}
                strokeDasharray="8 10"
                strokeDashoffset={-t * 60}
                opacity={feed * 0.75}
              />
            ))
          : null}

        <Truck x={1124} y={300} s={1.12} />
        <text
          x={1252}
          y={520}
          textAnchor="middle"
          fontFamily={ANTON}
          fontSize={22}
          letterSpacing={1.2}
          fill={C.ink}
          opacity={0.45}
        >
          THE FIRST TRUCK
        </text>
        {second > 0.01 ? (
          <Truck x={1124} y={556} s={0.5} opacity={second} />
        ) : null}

        <Pot
          x={1452}
          level={level}
          tint={salTint}
          colour={C.teal}
          name="SALARY"
          caption="PAID FIRST"
        />
        <Pot
          x={1612}
          level={level}
          tint={divTint}
          colour={C.accent}
          name="DIVIDEND"
          caption="WHAT REMAINS"
        />

        {/* the lock that a fifty-fifty deal puts on every decision */}
        {locked > 0.01 ? (
          <g opacity={locked}>
            <path
              d="M 1300 330 a 26 26 0 0 1 52 0 v 16 h -52 z"
              fill="none"
              stroke={C.accent}
              strokeWidth={7}
            />
            <rect
              x={1288}
              y={344}
              width={76}
              height={60}
              rx={12}
              fill={C.accent}
            />
            <circle cx={1326} cy={372} r={9} fill={C.paper} />
            <rect x={1322} y={376} width={8} height={16} rx={4} fill={C.paper} />
          </g>
        ) : null}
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
