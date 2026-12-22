import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

/**
 * A state drawn once in a hundred-unit box: the panhandle west along the top,
 * the peninsula running south, and the big bend between them.
 */
const OUTLINE =
  "M2,18 L58,14 L66,22 L72,33 L76,48 L80,62 L86,74 L90,84 L82,92 L74,96 L70,86 L73,78 L66,68 L60,54 L52,40 L44,30 L40,26 L30,26 L2,22 Z";

/** The game's map, left of the panel: the same state, condensed and smaller. */
const GAME = { x: 1150, y: 256, sx: 2.88, sy: 3.0 };
/** The real state, right of the panel, at its own size. */
const REAL = { x: 1520, y: 244, s: 3.2 };

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

type Pin = readonly [number, number];

type Pair = {
  at: string;
  game: string;
  real: string;
  pin?: Pin;
};

/** Each name in the game, the real place it was built from, and its pin. */
const PAIRS: readonly Pair[] = [
  { at: "03", game: "VICE CITY", real: "MIAMI", pin: [79, 67] },
  { at: "15", game: "LEONIDA", real: "FLORIDA" },
  { at: "17", game: "OCEAN BEACH", real: "SOUTH BEACH", pin: [82, 65] },
  { at: "18", game: "THE STOCKYARD", real: "WYNWOOD", pin: [77, 62] },
  { at: "20", game: "VICE BEACH", real: "MIAMI BEACH", pin: [83, 69] },
  { at: "21", game: "GRASSRIVERS", real: "EVERGLADES", pin: [76, 77] },
  { at: "24", game: "LEONIDA KEYS", real: "FLORIDA KEYS", pin: [79, 92] },
  { at: "27", game: "MOUNT KALAGA", real: "SUWANNEE RIVER", pin: [38, 24] },
  { at: "32", game: "VICE-DALE", real: "MIAMI-DADE", pin: [78, 66] },
  { at: "34", game: "AMBROSIA", real: "CLEWISTON", pin: [68, 58] },
  { at: "36", game: "PORT GELLHORN", real: "PANAMA CITY", pin: [16, 20] },
];

type Stat = { at: string; value: string; label: string };

/** The numbers the film keeps: the game on one side, the real state on the other. */
const STATS: readonly Stat[] = [
  { at: "40", value: "BAT CAVE, NC", label: "A TOWN FROM OUTSIDE FLORIDA" },
  { at: "50", value: "50+", label: "STREET ARTISTS PAINTED THE WALLS" },
  { at: "72", value: "600,000", label: "UNIQUE NPC ANIMATIONS" },
  { at: "77", value: "170+", label: "ANIMAL SPECIES IN THE STATE" },
  { at: "78", value: "62", label: "OF THEM ARE BIRDS" },
  { at: "87", value: "HURRICANES", label: "TROPICAL STORMS AND LOCAL RAIN" },
  { at: "91", value: "WEATHER CHANNEL", label: "WORKED ON THE GAME'S SKY" },
  { at: "94", value: "2,170 KM", label: "OF COASTLINE, THE LONGEST IN THE US" },
  { at: "96", value: "23 MILLION", label: "PEOPLE IN THE REAL FLORIDA" },
  { at: "100", value: "2×", label: "THE MAP OF GTA V" },
  { at: "101", value: "3 WORLDS", label: "GTA IV, GTA V AND RED DEAD II" },
  { at: "103", value: "33 SQ MI", label: "LEONIDA'S MEASURED LAND" },
  { at: "105", value: "170,310 KM²", label: "THE REAL FLORIDA" },
  { at: "106", value: "≈ 2,000×", label: "THE REAL STATE'S LAND" },
  { at: "107", value: "6,800", label: "POINTS OF INTEREST" },
  { at: "115", value: "BLEACHING", label: "THE REAL CORAL REEFS" },
  { at: "116", value: "HEALTHY", label: "THE GAME'S CORAL REEFS" },
  { at: "118", value: "HABITAT LOST", label: "THE REAL EVERGLADES" },
  { at: "119", value: "NO POLLUTION", label: "ALMOST NONE IN THE GAME" },
  { at: "129", value: "13 YEARS", label: "BETWEEN GTA V AND GTA VI" },
  { at: "130", value: "NOV 19, 2026", label: "THE RELEASE DATE" },
  { at: "132", value: "$1 BILLION", label: "REPORTED BUDGET, PARTLY DISPUTED" },
  { at: "133", value: "32.5 MILLION", label: "PRE-ORDERS, A RECORD" },
  { at: "135", value: "$3.79 BILLION", label: "IN THE FIRST 24 HOURS" },
  { at: "137", value: "30 FPS", label: "ON EVERY CONSOLE AT LAUNCH" },
  { at: "138", value: "98 / 99", label: "METACRITIC SCORES, PS5 / XBOX" },
  { at: "139", value: "8 OF 9", label: "GAME AWARDS WON" },
  { at: "144", value: "32%", label: "MORE LEAVE REQUESTS" },
  { at: "145", value: "29%", label: "MORE LEAVE IN AUSTRALIA" },
  { at: "146", value: "$70 MILLION", label: "A DAY OFF IN AUSTRALIA" },
  { at: "148", value: "2 MILLION", label: "USED THE NEW ZEALAND TRICK" },
  { at: "150", value: "33%", label: "FEWER 911 CALLS ABOUT CAR THEFT" },
  { at: "151", value: "50%", label: "FEWER ROBBERY CALLS" },
];

type Card =
  | ({ kind: "pair" } & Pair & { start: number })
  | ({ kind: "stat" } & Stat & { start: number });

/** Every translation and every number, in the order the voice names them. */
const CARDS: readonly Card[] = (() => {
  const cards: Card[] = [];
  for (const pair of PAIRS) {
    cards.push({ kind: "pair", ...pair, start: beat(pair.at).start });
  }
  for (const stat of STATS) {
    cards.push({ kind: "stat", ...stat, start: beat(stat.at).start });
  }
  return cards.sort((a, b) => a.start - b.start);
})();

const PINS: readonly (Pair & { pin: Pin; start: number })[] = PAIRS.filter(
  (pair): pair is Pair & { pin: Pin } => Boolean(pair.pin),
)
  .map((pair) => ({ ...pair, pin: pair.pin, start: beat(pair.at).start }))
  .sort((a, b) => a.start - b.start);

/** Anton is narrow: this keeps a word inside the column it is given. */
const fit = (text: string, width: number, cap: number) =>
  Math.min(cap, Math.floor(width / (0.55 * Math.max(1, text.length))));

const EYEBROW: React.CSSProperties = {
  fontFamily: ANTON,
  fontSize: 24,
  letterSpacing: "0.12em",
  color: C.ink,
  opacity: 0.5,
};

/** The translation of one name, in the game and in the real state. */
const NameRow: React.FC<{
  label: string;
  text: string;
  color: string;
}> = ({ label, text, color }) => (
  <div style={{ display: "flex", alignItems: "baseline", marginTop: 12 }}>
    <div
      style={{
        fontFamily: ANTON,
        fontSize: 24,
        letterSpacing: "0.12em",
        color,
        opacity: 0.75,
        width: 92,
        flex: "none",
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontFamily: ANTON,
        fontSize: fit(text, 640, 100),
        lineHeight: 0.95,
        letterSpacing: "-0.02em",
        color,
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  </div>
);

/**
 * Episode 15: two states side by side, the game's Leonida and the real
 * Florida, with a pin for every place the film translates.
 */
export const Atlas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let current: Card | null = null;
  for (const card of CARDS) {
    if (card.start <= t) {
      current = card;
    }
  }

  const draw = prog(t, 0.2, 2.8, easeOut);
  const outline = {
    fillOpacity: (draw * 0.07).toFixed(3),
    strokeDasharray: 1,
    strokeDashoffset: 1 - draw,
  };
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
          y={188}
          width={770}
          height={424}
          rx={26}
          fill={C.ink}
          fillOpacity={0.04}
          stroke={C.ink}
          strokeOpacity={0.1}
          strokeWidth={2}
        />
        <text
          x={GAME.x}
          y={232}
          fontFamily="Anton, Impact, sans-serif"
          fontSize={26}
          letterSpacing={1.5}
          fill={C.accent}
          opacity={0.95}
        >
          LEONIDA — THE GAME
        </text>
        <text
          x={REAL.x}
          y={232}
          fontFamily="Anton, Impact, sans-serif"
          fontSize={26}
          letterSpacing={1.5}
          fill={C.ink}
          opacity={0.7}
        >
          FLORIDA — THE REAL ONE
        </text>

        <path
          d={OUTLINE}
          transform={`translate(${GAME.x} ${GAME.y}) scale(${GAME.sx} ${GAME.sy})`}
          fill={C.accent}
          stroke={C.accent}
          strokeWidth={9 / GAME.sx}
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          style={outline}
        />
        <path
          d={OUTLINE}
          transform={`translate(${REAL.x} ${REAL.y}) scale(${REAL.s})`}
          fill={C.ink}
          stroke={C.ink}
          strokeWidth={8 / REAL.s}
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          style={outline}
        />

        {PINS.map((pin) => {
          const a = prog(t, pin.start, pin.start + 0.7, easeOut);
          if (a <= 0) {
            return null;
          }
          const gx = GAME.x + pin.pin[0] * GAME.sx;
          const gy = GAME.y + pin.pin[1] * GAME.sy;
          const rx = REAL.x + pin.pin[0] * REAL.s;
          const ry = REAL.y + pin.pin[1] * REAL.s;
          const live =
            current !== null &&
            current.kind === "pair" &&
            current.at === pin.at;
          return (
            <g key={pin.at} opacity={a}>
              {live ? (
                <line
                  x1={gx}
                  y1={gy}
                  x2={rx}
                  y2={ry}
                  stroke={C.ink}
                  strokeWidth={3}
                  strokeDasharray="9 11"
                  opacity={0.6}
                />
              ) : null}
              <circle
                cx={gx}
                cy={gy}
                r={live ? 12 : 7}
                fill={C.accent}
              />
              <circle cx={rx} cy={ry} r={live ? 12 : 7} fill={C.ink} />
              {live ? (
                <circle
                  cx={rx}
                  cy={ry}
                  r={22 + 8 * Math.sin(t * 3)}
                  fill="none"
                  stroke={C.ink}
                  strokeWidth={3}
                  opacity={0.35}
                />
              ) : null}
            </g>
          );
        })}
      </svg>

      {current ? (
        <div
          style={{
            position: "absolute",
            left: 1104,
            top: 632,
            width: 748,
            opacity: pop,
            translate: `0px ${(1 - pop) * 26}px`,
          }}
        >
          {current.kind === "pair" ? (
            <>
              <div style={EYEBROW}>THE TRANSLATION</div>
              <NameRow
                label="GAME"
                text={current.game}
                color={C.accent}
              />
              <NameRow label="REAL" text={current.real} color={C.ink} />
            </>
          ) : (
            <>
              <div style={EYEBROW}>THE NUMBER</div>
              <div
                style={{
                  fontFamily: ANTON,
                  fontSize: fit(current.value, 730, 112),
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
                  fontSize: fit(current.label, 730, 34),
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
            </>
          )}
        </div>
      ) : null}
    </>
  );
};
