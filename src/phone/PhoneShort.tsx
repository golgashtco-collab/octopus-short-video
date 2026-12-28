import React from "react";
import {
  AbsoluteFill,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Kinetic, Paper } from "../frames";
import { activeLine, C, easeOut, prog } from "../lib";
import { Music, Narration } from "../sound";
import { PHONE, beat } from "./timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";
const HALFTONE = "radial-gradient(rgba(21,19,15,0.55) 1.2px, transparent 1.4px)";

/** Photographs fetched for this episode's own topic. */
const PHOTOS = [
  "stock/phone/image-1.jpg",
  "stock/phone/image-2.jpg",
  "stock/phone/image-3.jpg",
  "stock/phone/image-4.jpg",
];

/** A photograph taped on the page, switching position every beat. */
const Photo: React.FC<{ n: number; pop: number }> = ({ n, pop }) => {
  const src = PHOTOS[n % PHOTOS.length];
  const left = n % 2 === 0 ? 90 : 520;
  const top = n % 2 === 0 ? 1040 : 950;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: 430,
        opacity: pop,
        rotate: `${n % 2 === 0 ? -3 : 3.5}deg`,
        background: "#F7F2E6",
        padding: 14,
        paddingBottom: 40,
        boxShadow: "0 18px 40px rgba(21,19,15,0.28)",
      }}
    >
      <div style={{ position: "relative", width: "100%", height: 300 }}>
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "grayscale(1) contrast(1.18)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: HALFTONE,
            backgroundSize: "7px 7px",
            mixBlendMode: "multiply",
            opacity: 0.3,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: -14,
          width: 84,
          height: 26,
          translate: "-50% 0",
          rotate: "-4deg",
          background: "rgba(225,74,43,0.55)",
        }}
      />
    </div>
  );
};

/** Ten pulls: three pay, seven do not. */
const Pulls: React.FC<{ on: number }> = ({ on }) =>
  on <= 0.01 ? null : (
    <div style={{ position: "absolute", left: 90, top: 1080, width: 900, opacity: on }}>
      <div style={{ display: "flex", gap: 16 }}>
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            style={{
              width: 74,
              height: 74,
              borderRadius: 14,
              background: [2, 5, 9].includes(i) ? C.accent : C.ink,
              opacity: [2, 5, 9].includes(i) ? 0.95 : 0.16,
            }}
          />
        ))}
      </div>
      <div style={{ marginTop: 22, fontFamily: ANTON, fontSize: 38, letterSpacing: 1.6, color: C.ink, opacity: 0.65 }}>
        THREE PAY. SEVEN DO NOT.
      </div>
    </div>
  );

/** Dopamine fires before the reward. */
const Curve: React.FC<{ on: number }> = ({ on }) =>
  on <= 0.01 ? null : (
    <div style={{ position: "absolute", left: 90, top: 1040, width: 900, opacity: on }}>
      <svg viewBox="0 0 900 260" width={900} height={260}>
        <path d="M20 200 C 220 200, 320 40, 520 120 S 800 220, 880 210" fill="none" stroke={C.accent} strokeWidth={10} strokeLinecap="round" />
        <line x1={520} y1={20} x2={520} y2={230} stroke={C.ink} strokeWidth={5} strokeDasharray="12 10" opacity={0.5} />
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: ANTON, fontSize: 32, letterSpacing: 1.4, color: C.ink, opacity: 0.7 }}>
        <span>BEFORE</span>
        <span>THE REWARD</span>
      </div>
    </div>
  );

/** Ninety-six a day. */
const Stat: React.FC<{ on: number }> = ({ on }) =>
  on <= 0.01 ? null : (
    <div style={{ position: "absolute", left: 90, top: 1000, width: 900, opacity: on, textAlign: "center" }}>
      <div style={{ fontFamily: ANTON, fontSize: 300, lineHeight: 1, color: C.accent }}>96×</div>
      <div style={{ fontFamily: ANTON, fontSize: 40, letterSpacing: 2, color: C.ink, opacity: 0.7 }}>
        CHECKS, EVERY DAY
      </div>
    </div>
  );

/** No badge, no buzz. */
const Card: React.FC<{ on: number }> = ({ on }) =>
  on <= 0.01 ? null : (
    <div
      style={{
        position: "absolute",
        left: 90,
        top: 1030,
        width: 900,
        opacity: on,
        border: `4px solid ${C.ink}`,
        borderRadius: 24,
        padding: 34,
        background: "rgba(21,19,15,0.05)",
        fontFamily: ANTON,
        fontSize: 42,
        letterSpacing: 1.4,
        color: C.ink,
      }}
    >
      NO BADGE · NO BUZZ · CHECK IN ONE BATCH
    </div>
  );

export const PhoneShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const line = activeLine(PHONE, t);
  const n = line ? Number(line.id) : 1;
  const started = line ? line.start : 0;
  const pop = prog(t, started, started + 0.35, easeOut);

  // a punch in on the twist, the way an editor would sell it
  const twist = prog(t, beat("08").start, beat("08").start + 0.35, easeOut);
  const punch = 1 + 0.07 * twist * (1 - prog(t, beat("09").start, beat("09").start + 0.5));

  const q = Math.floor(t * 8) / 8;
  void q;

  const showPhoto = [1, 2, 8, 9, 10, 11, 17, 20].includes(n);
  const showPulls = n >= 3 && n <= 7;
  const showCurve = n >= 12 && n <= 14;
  const showStat = n === 15 || n === 16;
  const showCard = n === 18 || n === 19;

  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <AbsoluteFill style={{ scale: punch }}>
        {showPhoto ? <Photo n={n} pop={pop} /> : null}
        <Pulls on={showPulls ? pop : 0} />
        <Curve on={showCurve ? pop : 0} />
        <Stat on={showStat ? pop : 0} />
        <Card on={showCard ? pop : 0} />
      </AbsoluteFill>
      <Kinetic lines={PHONE} />
      <Music />
      <Narration src="voice/phone/narration.mp3" />
    </AbsoluteFill>
  );
};
