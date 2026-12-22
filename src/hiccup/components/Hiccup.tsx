import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeOut, prog } from "../../lib";
import { beat } from "../timeline";

const CX = 540;
/** How far the vocal cords part when the glottis is open. */
const GAP = 30;
/** One hiccup every second and a half. */
const CYCLE = 1.5;

/** Episode 16: a diaphragm that jerks, and cords that shut on the breath. */
export const Hiccup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // The diaphragm jerks on a rhythm once the first hiccup starts.
  const from = beat("03").start;
  const ph = t >= from ? ((t - from) % CYCLE + CYCLE) % CYCLE : -1;
  const contract =
    ph < 0 ? 0 : prog(ph, 0, 0.07) * (1 - prog(ph, 0.07, 0.6, easeOut));
  const hic = ph < 0 ? 0 : Math.max(0, 1 - ph / 0.5);
  const apex = 1040 + 175 * contract;

  // The cords snap shut at beat 04 and stay shut.
  const shut = prog(t, beat("04").start, beat("04").start + 0.12, easeOut);
  const reach = GAP * (1 - shut);

  // "35 ms": how long the gap takes to close, while the line names it.
  const ms =
    prog(t, beat("05").start, beat("05").start + 0.5) *
    (1 - prog(t, beat("06").start, beat("06").start + 0.4));

  // The reflex arc from the diaphragm up to the brain stem (06 to 09).
  const arc =
    prog(t, beat("06").start, beat("06").start + 0.5) *
    (1 - prog(t, beat("10").start, beat("10").start + 0.5));

  // The tadpole and its gills (12 to 15), gulping until carbon dioxide comes.
  const tad =
    prog(t, beat("12").start, beat("12").start + 0.5) *
    (1 - prog(t, beat("15").start, beat("15").start + 0.4));
  const gulp = tad * (1 - prog(t, beat("14").start, beat("14").start + 0.5));
  const co2 =
    prog(t, beat("14").start, beat("14").start + 0.5) *
    (1 - prog(t, beat("15").start, beat("15").start + 0.4));

  // The paper bag (15 to 16).
  const bag =
    prog(t, beat("15").start, beat("15").start + 0.5) *
    (1 - prog(t, beat("16").start, beat("16").start + 0.4));

  // The mammals that suckle their young (16 to 17).
  const mam =
    prog(t, beat("16").start, beat("16").start + 0.4) *
    (1 - prog(t, beat("17").start, beat("17").start + 0.4));

  // The premature babies' 2.5% (17) and the man's 68 years (18).
  const pct =
    prog(t, beat("17").start, beat("17").start + 0.5) *
    (1 - prog(t, beat("18").start, beat("18").start + 0.4));
  const yrs =
    prog(t, beat("18").start, beat("18").start + 0.5) *
    (1 - prog(t, beat("19").start, beat("19").start + 0.4));

  // Someone talking about you (19 to the end).
  const talk = prog(t, beat("19").start, beat("19").start + 0.5);

  const label =
    prog(t, beat("02").start, beat("02").start + 0.5) * 0.6;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      {/* the ribs, faint behind the organs */}
      {[760, 860, 960, 1060].map((y) => (
        <path
          key={`rib${y}`}
          d={`M170,${y} Q540,${y - 110} 910,${y}`}
          fill="none"
          stroke={C.ink}
          strokeWidth={14}
          strokeLinecap="round"
          opacity={0.06}
        />
      ))}

      {/* the brain stem, where the reflex is answered */}
      <circle cx={890} cy={600} r={46} fill={C.ink} opacity={0.85} />
      <text
        x={890}
        y={690}
        textAnchor="middle"
        fontFamily="Anton, Impact, sans-serif"
        fontSize={28}
        fill={C.ink}
        opacity={0.55}
      >
        BRAIN STEM
      </text>

      {/* the reflex arc */}
      {arc > 0.01 ? (
        <path
          d="M800,1210 C930,1060 950,730 900,620"
          fill="none"
          stroke={C.accent}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray="20 18"
          strokeDashoffset={-t * 90}
          opacity={arc * 0.9}
        />
      ) : null}

      {/* the two lungs */}
      <path
        d="M300,1060 C280,940 370,900 415,975 C445,1030 435,1105 400,1140 C370,1170 310,1150 300,1060 Z"
        fill={C.ink}
        fillOpacity={0.05}
        stroke={C.ink}
        strokeWidth={12}
      />
      <path
        d="M780,1060 C800,940 710,900 665,975 C635,1030 645,1105 680,1140 C710,1170 770,1150 780,1060 Z"
        fill={C.ink}
        fillOpacity={0.05}
        stroke={C.ink}
        strokeWidth={12}
      />

      {/* the bronchi and the windpipe */}
      <path
        d="M505,880 Q430,930 390,1000"
        fill="none"
        stroke={C.ink}
        strokeWidth={16}
        strokeLinecap="round"
      />
      <path
        d="M575,880 Q650,930 690,1000"
        fill="none"
        stroke={C.ink}
        strokeWidth={16}
        strokeLinecap="round"
      />
      <line x1={505} y1={700} x2={505} y2={880} stroke={C.ink} strokeWidth={14} />
      <line x1={575} y1={700} x2={575} y2={880} stroke={C.ink} strokeWidth={14} />
      {[740, 780, 820, 860].map((y) => (
        <line
          key={`ring${y}`}
          x1={505}
          y1={y}
          x2={575}
          y2={y}
          stroke={C.ink}
          strokeWidth={6}
          opacity={0.3}
        />
      ))}

      {/* the diaphragm: a dome that flattens with every hiccup */}
      <path
        d={`M230,1230 Q540,${apex} 850,1230`}
        fill="none"
        stroke={C.ink}
        strokeWidth={18}
        strokeLinecap="round"
      />
      {contract > 0.01 ? (
        <path
          d={`M230,1230 Q540,${apex} 850,1230`}
          fill="none"
          stroke={C.accent}
          strokeWidth={18}
          strokeLinecap="round"
          opacity={contract}
        />
      ) : null}
      <text
        x={170}
        y={1300}
        fontFamily="Anton, Impact, sans-serif"
        fontSize={32}
        fill={C.ink}
        opacity={label}
      >
        DIAPHRAGM
      </text>

      {/* the voice box and its cords */}
      <path
        d="M430,570 Q540,520 650,570 L630,700 Q540,730 450,700 Z"
        fill={C.cream}
        stroke={C.ink}
        strokeWidth={12}
      />
      <line
        x1={455}
        y1={640}
        x2={CX - reach}
        y2={640}
        stroke={C.ink}
        strokeWidth={16}
        strokeLinecap="round"
      />
      <line
        x1={625}
        y1={640}
        x2={CX + reach}
        y2={640}
        stroke={C.ink}
        strokeWidth={16}
        strokeLinecap="round"
      />

      {/* the sound the cords make: a burst at every hiccup */}
      {hic > 0.01 && shut > 0.5
        ? [-1, 0, 1].map((k) => {
            const up = 40 + 60 * (1 - hic);
            return (
              <line
                key={`s${k}`}
                x1={CX + k * 22}
                y1={620}
                x2={CX + k * (22 + 26 * (1 - hic))}
                y2={620 - up}
                stroke={C.accent}
                strokeWidth={10}
                strokeLinecap="round"
                opacity={hic * 0.85}
              />
            );
          })
        : null}

      {/* 35 ms: the glottis shuts in that time */}
      {ms > 0.01 ? (
        <g opacity={ms}>
          <rect x={170} y={1490} width={82} height={24} rx={8} fill={C.accent} />
          <text
            x={170}
            y={1640}
            fontFamily="Anton, Impact, sans-serif"
            fontSize={110}
            fill={C.accent}
          >
            35 MS
          </text>
          <text
            x={170}
            y={1702}
            fontFamily="Anton, Impact, sans-serif"
            fontSize={40}
            fill={C.ink}
            opacity={0.65}
          >
            THE GLOTTIS SHUTS
          </text>
        </g>
      ) : null}

      {/* the tadpole and its gills */}
      {tad > 0.01 ? (
        <g opacity={tad}>
          <path
            d="M548,1390 C440,1350 330,1430 210,1396 C330,1470 450,1460 548,1450 Z"
            fill={C.accent}
          />
          <ellipse
            cx={640}
            cy={1420}
            rx={100}
            ry={64}
            fill={C.cream}
            stroke={C.ink}
            strokeWidth={12}
          />
          <circle cx={700} cy={1402} r={12} fill={C.ink} />
          {[0, 1, 2].map((i) => (
            <path
              key={`g${i}`}
              d={`M${562 - i * 4},${1380 + i * 34} Q${590 - i * 4},${1394 + i * 34} ${562 - i * 4},${1408 + i * 34}`}
              fill="none"
              stroke={C.accent}
              strokeWidth={12}
              strokeLinecap="round"
              opacity={1 - 0.6 * co2}
            />
          ))}
        </g>
      ) : null}

      {/* the gulp: water drawn across the gills */}
      {gulp > 0.01
        ? Array.from({ length: 6 }, (_, i) => {
            const p = ((t * 0.9 + i * 0.167) % 1 + 1) % 1;
            return (
              <circle
                key={`w${i}`}
                cx={800 - p * 420}
                cy={1400 + (i - 2.5) * 24}
                r={11}
                fill={C.teal}
                opacity={gulp * (1 - p) * 0.9}
              />
            );
          })
        : null}

      {/* carbon dioxide, which stops both of them */}
      {co2 > 0.01
        ? Array.from({ length: 5 }, (_, i) => {
            const p = ((t * 0.7 + i * 0.2) % 1 + 1) % 1;
            return (
              <circle
                key={`c${i}`}
                cx={560 + i * 34}
                cy={1330 - p * 150}
                r={12}
                fill={C.teal}
                opacity={co2 * (1 - p) * 0.9}
              />
            );
          })
        : null}

      {/* the paper bag */}
      {bag > 0.01 ? (
        <g opacity={bag}>
          <path
            d="M250,1610 L410,1610 L385,1370 Q330,1338 275,1370 Z"
            fill={C.cream}
            stroke={C.ink}
            strokeWidth={12}
          />
          <path
            d="M275,1370 Q330,1400 385,1370"
            fill="none"
            stroke={C.ink}
            strokeWidth={8}
          />
          {[0, 1, 2].map((i) => {
            const p = ((t * 0.8 + i * 0.33) % 1 + 1) % 1;
            return (
              <circle
                key={`b${i}`}
                cx={290 + i * 40}
                cy={1310 - p * 80}
                r={10}
                fill={C.teal}
                opacity={bag * (1 - p) * 0.9}
              />
            );
          })}
        </g>
      ) : null}

      {/* the mammals that suckle their young */}
      {mam > 0.01 ? (
        <g opacity={mam}>
          <path d="M600,1460 L600,1392 L658,1430 Z" fill={C.ink} />
          <path d="M720,1460 L720,1392 L662,1430 Z" fill={C.ink} />
          <circle cx={660} cy={1500} r={76} fill={C.ink} />
          <circle cx={790} cy={1560} r={46} fill={C.accent} />
        </g>
      ) : null}

      {/* a premature baby hiccups 2.5% of the time */}
      {pct > 0.01 ? (
        <g opacity={pct}>
          <text
            x={170}
            y={1540}
            fontFamily="Anton, Impact, sans-serif"
            fontSize={130}
            fill={C.teal}
          >
            2.5%
          </text>
          <rect
            x={170}
            y={1600}
            width={740}
            height={28}
            rx={14}
            fill={C.ink}
            opacity={0.14}
          />
          <rect
            x={170}
            y={1600}
            width={18.5}
            height={28}
            rx={9}
            fill={C.teal}
          />
          <text
            x={170}
            y={1692}
            fontFamily="Anton, Impact, sans-serif"
            fontSize={42}
            fill={C.ink}
            opacity={0.65}
          >
            OF THEIR TIME
          </text>
        </g>
      ) : null}

      {/* 68 years: about 430 million hiccups */}
      {yrs > 0.01 ? (
        <g opacity={yrs}>
          <text
            x={170}
            y={1400}
            fontFamily="Anton, Impact, sans-serif"
            fontSize={36}
            fill={C.ink}
            opacity={0.6}
          >
            CHARLES OSBORNE
          </text>
          <text
            x={170}
            y={1530}
            fontFamily="Anton, Impact, sans-serif"
            fontSize={140}
            fill={C.accent}
          >
            68 YEARS
          </text>
          <text
            x={170}
            y={1620}
            fontFamily="Anton, Impact, sans-serif"
            fontSize={46}
            fill={C.ink}
            opacity={0.75}
          >
            430 MILLION HICCUPS
          </text>
        </g>
      ) : null}

      {/* someone, somewhere, is talking about you */}
      {talk > 0.01 ? (
        <g opacity={talk}>
          <rect
            x={180}
            y={1370}
            width={400}
            height={200}
            rx={70}
            fill={C.cream}
            stroke={C.ink}
            strokeWidth={12}
          />
          <path
            d="M260,1566 L330,1566 L250,1640 Z"
            fill={C.cream}
            stroke={C.ink}
            strokeWidth={12}
          />
          <circle cx={280} cy={1470} r={18} fill={C.accent} />
          <circle cx={380} cy={1470} r={18} fill={C.accent} />
          <circle cx={480} cy={1470} r={18} fill={C.accent} />
        </g>
      ) : null}
    </svg>
  );
};
