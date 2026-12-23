import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

/** The Earth, at the centre of the diagram. */
const E = { x: 1478, y: 448, r: 92 };
/** The receiver, standing on the top of the Earth. */
const R = { x: E.x, y: E.y - E.r };
/** Six orbital planes, drawn as one flattened ellipse each. */
const PLANES = [0, 30, 60, 90, 120, 150];
const RX = 224;
const RY = 62;
const PER_PLANE = 5;

type Sat = { x: number; y: number; key: string };

/** Every satellite, placed on its plane at this moment. */
const satellites = (t: number): Sat[] => {
  const out: Sat[] = [];
  for (let p = 0; p < PLANES.length; p += 1) {
    const th = (PLANES[p] * Math.PI) / 180;
    const cos = Math.cos(th);
    const sin = Math.sin(th);
    const count = p === 0 ? PER_PLANE + 1 : PER_PLANE;
    for (let i = 0; i < count; i += 1) {
      const a = t * 0.22 + (i * 2 * Math.PI) / count + p * 0.7;
      const ox = RX * Math.cos(a);
      const oy = RY * Math.sin(a);
      out.push({
        x: E.x + ox * cos - oy * sin,
        y: E.y + ox * sin + oy * cos,
        key: `${p}-${i}`,
      });
    }
  }
  return out;
};

/** The satellites that can see the receiver: above it, and off the disc. */
const inSight = (s: Sat) =>
  Math.hypot(s.x - E.x, s.y - E.y) > E.r + 8 && s.y < E.y - 12;

type Card = { at: string; value: string; label: string };

/** The numbers the film keeps: the height, the clocks, and the errors. */
const CARD_LIST: readonly Card[] = [
  { at: "11", value: "300,000 KM/S", label: "THE SPEED OF LIGHT" },
  { at: "15", value: "31", label: "SATELLITES WORKING" },
  { at: "16", value: "24", label: "THE ORIGINAL DESIGN" },
  { at: "17", value: "6", label: "ORBITAL PLANES" },
  { at: "18", value: "55°", label: "THE INCLINATION" },
  { at: "20", value: "20,200 KM", label: "THE HEIGHT — 67 MS OF DELAY" },
  { at: "22", value: "11H 58M", label: "ONE ORBIT" },
  { at: "25", value: "9", label: "IN VIEW, USUALLY" },
  { at: "31", value: "A FEW NS", label: "THE CLOCKS ARE KEPT TOGETHER" },
  { at: "42", value: "4", label: "SATELLITES NEEDED" },
  { at: "52", value: "GDOP", label: "DILUTION OF PRECISION" },
  { at: "64", value: "38 µs", label: "FASTER, EVERY DAY" },
  { at: "66", value: "11 KM", label: "A DAY, WITHOUT THE FIX" },
  { at: "68", value: "10.23 MHz", label: "MINUS A TINY FRACTION" },
  { at: "79", value: "3–5 M", label: "THE CONSUMER ACCURACY" },
  { at: "80", value: "30 CM", label: "WITH THE L5 SIGNAL" },
  { at: "81", value: "2 CM", label: "FOR SURVEYORS" },
  { at: "86", value: "1575.42 MHz", label: "THE L1 BAND" },
  { at: "89", value: "50 BITS/S", label: "THE MESSAGE RATE" },
  { at: "95", value: "10 BITS", label: "THE WEEK COUNTER" },
  { at: "96", value: "19.6 YEARS", label: "ONE ROLLOVER" },
  { at: "111", value: "$1.84 BILLION", label: "A YEAR TO RUN IT" },
  { at: "114", value: "1957", label: "SPUTNIK, AND A DOPPLER SHIFT" },
  { at: "119", value: "1973", label: "A DOZEN OFFICERS AT THE PENTAGON" },
  { at: "122", value: "KAL 007", label: "1983: 269 PEOPLE" },
  { at: "125", value: "2000", label: "SELECTIVE AVAILABILITY OFF" },
  { at: "128", value: "4", label: "GLOBAL SYSTEMS" },
  { at: "138", value: "ONE CLOCK", label: "BANKS, GRIDS, PHONE NETWORKS" },
  { at: "145", value: "70% → 6%", label: "GUIDED SHELLS IN UKRAINE" },
  { at: "150", value: "18 KM", label: "ABOVE IT, A MUNITION" },
  { at: "151", value: "515 M/S", label: "FASTER: A WEAPON" },
  { at: "153", value: "18 S", label: "AHEAD OF UTC" },
];

const CARDS: readonly (Card & { start: number })[] = CARD_LIST.map(
  (card) => ({ ...card, start: beat(card.at).start }),
).sort((a, b) => a.start - b.start);

/** Anton is narrow: this keeps a word inside the column it is given. */
const fit = (text: string, width: number, cap: number) =>
  Math.min(cap, Math.floor(width / (0.55 * Math.max(1, text.length))));

/**
 * Episode 17: thirty-one clocks in orbit, and the delay that turns time
 * into a place.
 */
export const Sky: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let current: Card | null = null;
  for (const card of CARDS) {
    if (card.start <= t) {
      current = card;
    }
  }

  const sats = satellites(t);
  const visible = sats.filter(inSight);
  const used = visible
    .slice()
    .sort(
      (a, b) =>
        Math.hypot(a.x - R.x, a.y - R.y) - Math.hypot(b.x - R.x, b.y - R.y),
    )
    .slice(0, 4);
  const usedKeys = used.map((s) => s.key);

  const beams =
    prog(t, beat("05").start, beat("08").start, easeOut) *
    (1 - prog(t, beat("155").start, beat("155").start + 0.6));
  const pop = current
    ? prog(t, current.start, current.start + 0.5, easeOut)
    : 0;
  const ring = 22 + 6 * Math.sin(t * 3);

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
          fontFamily="Anton, Impact, sans-serif"
          fontSize={26}
          letterSpacing={1.5}
          fill={C.ink}
          opacity={0.5}
        >
          THE CONSTELLATION
        </text>

        {/* the six orbital planes */}
        {PLANES.map((deg) => (
          <ellipse
            key={`o${deg}`}
            cx={E.x}
            cy={E.y}
            rx={RX}
            ry={RY}
            transform={`rotate(${deg} ${E.x} ${E.y})`}
            fill="none"
            stroke={C.ink}
            strokeWidth={3}
            opacity={0.16}
          />
        ))}

        {/* the signals, from the four satellites the receiver is using */}
        {beams > 0.01
          ? used.map((s) => (
              <line
                key={`b${s.key}`}
                x1={s.x}
                y1={s.y}
                x2={R.x}
                y2={R.y}
                stroke={C.accent}
                strokeWidth={3}
                strokeDasharray="9 11"
                strokeDashoffset={-t * 60}
                opacity={beams * 0.8}
              />
            ))
          : null}

        {/* the satellites outside the Earth */}
        {sats.map((s) => {
          const dist = Math.hypot(s.x - E.x, s.y - E.y);
          if (dist <= E.r + 8) {
            return null;
          }
          const isUsed = usedKeys.indexOf(s.key) >= 0;
          const seen = inSight(s);
          return (
            <g key={`s${s.key}`}>
              {isUsed ? (
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={16}
                  fill="none"
                  stroke={C.accent}
                  strokeWidth={2}
                  opacity={0.5}
                />
              ) : null}
              <circle
                cx={s.x}
                cy={s.y}
                r={isUsed ? 8 : 5}
                fill={seen ? C.accent : C.ink}
                opacity={isUsed ? 1 : seen ? 0.7 : 0.35}
              />
            </g>
          );
        })}

        {/* the Earth */}
        <circle
          cx={E.x}
          cy={E.y}
          r={E.r}
          fill={C.paper}
          stroke={C.ink}
          strokeWidth={10}
        />
        <ellipse
          cx={E.x}
          cy={E.y}
          rx={E.r * 0.42}
          ry={E.r}
          fill="none"
          stroke={C.ink}
          strokeWidth={3}
          opacity={0.18}
        />
        <ellipse
          cx={E.x}
          cy={E.y}
          rx={E.r}
          ry={E.r * 0.28}
          fill="none"
          stroke={C.ink}
          strokeWidth={3}
          opacity={0.18}
        />

        {/* the receiver, and the clock it does not trust */}
        <circle
          cx={R.x}
          cy={R.y}
          r={ring}
          fill="none"
          stroke={C.accent}
          strokeWidth={3}
          opacity={0.35}
        />
        <circle cx={R.x} cy={R.y} r={11} fill={C.accent} />
        <text
          x={E.x}
          y={E.y + E.r + 78}
          textAnchor="middle"
          fontFamily="Anton, Impact, sans-serif"
          fontSize={28}
          letterSpacing={1.5}
          fill={C.ink}
          opacity={0.55}
        >
          THE RECEIVER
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
            THE NUMBER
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
