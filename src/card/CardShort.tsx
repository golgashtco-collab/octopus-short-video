import React from "react";
import {
  AbsoluteFill,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Kinetic, Paper } from "../frames";
import { heldBeat } from "../held";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { CARD, CARD_SECONDS } from "./timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";
const HALFTONE = "radial-gradient(rgba(21,19,15,0.55) 1.2px, transparent 1.4px)";

/** Episode 28. One photograph per beat, chosen by the line that is being spoken. */
const photoOf = (n: number) => `stock/card/image-${(n - 1) * 3 + 1}.jpg`;

/**
 * Each beat shows exactly one picture: either its photograph or one motion
 * graphic. The picture is picked from the beat in force, so it switches on
 * the exact frame the beat starts and the two never share the screen.
 */
const PHOTO_BEATS = new Set([1, 2, 3, 9, 10, 11, 12, 15, 16, 17, 18, 19, 20]);
const BARS_BEATS = new Set([4, 5, 6]);
const TWOX_BEATS = new Set([7, 8]);
const LIST_BEATS = new Set([13, 14]);

/** A photograph taped onto the page, filling the plate under the text. */
const Photo: React.FC<{ n: number; push: number }> = ({ n, push }) => (
  <div
    style={{
      position: "absolute",
      left: 90,
      top: 900,
      width: 900,
      rotate: n % 2 === 0 ? "-1.6deg" : "1.6deg",
      background: "#F7F2E6",
      padding: 18,
      paddingBottom: 52,
      boxShadow: "0 22px 46px rgba(21,19,15,0.3)",
    }}
  >
    <div style={{ position: "relative", width: "100%", height: 600, overflow: "hidden" }}>
      <Img
        src={staticFile(photoOf(n))}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${push})`,
          filter: "grayscale(1) contrast(1.2)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: HALFTONE,
          backgroundSize: "8px 8px",
          mixBlendMode: "multiply",
          opacity: 0.32,
        }}
      />
    </div>
  </div>
);

/** Two bars: the pain is now, or the pain is later. */
const Bars: React.FC = () => (
  <div style={{ position: "absolute", left: 90, top: 990, width: 900 }}>
    {[
      { label: "CASH — THE PAIN IS NOW", value: 92, colour: C.accent },
      { label: "CARD — THE PAIN IS LATER", value: 28, colour: C.ink },
    ].map((row) => (
      <div key={row.label} style={{ marginBottom: 44 }}>
        <div style={{ fontFamily: ANTON, fontSize: 40, letterSpacing: 1.6, color: C.ink, opacity: 0.65 }}>
          {row.label}
        </div>
        <div
          style={{
            marginTop: 12,
            height: 78,
            width: `${row.value}%`,
            background: row.colour,
            borderRadius: 12,
            opacity: 0.92,
          }}
        />
      </div>
    ))}
  </div>
);

/** The same item, paid by card, for twice the price. */
const TwoX: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 90,
      top: 960,
      width: 900,
      textAlign: "center",
    }}
  >
    <div style={{ fontFamily: ANTON, fontSize: 300, lineHeight: 1, color: C.accent }}>2×</div>
    <div style={{ fontFamily: ANTON, fontSize: 42, letterSpacing: 2, color: C.ink, opacity: 0.7 }}>
      THE SAME ITEM, PAID BY CARD
    </div>
  </div>
);

/** Four ways to hide the moment of payment. */
const List: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 90,
      top: 975,
      width: 900,
      border: `4px solid ${C.ink}`,
      borderRadius: 24,
      padding: 34,
      background: "rgba(21,19,15,0.05)",
    }}
  >
    {["ONE-CLICK CHECKOUT", "A SAVED CARD", "A PREPAID CARD", "A WATCH"].map((line) => (
      <div
        key={line}
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: ANTON,
          fontSize: 42,
          letterSpacing: 1.2,
          color: C.ink,
          padding: "14px 0",
        }}
      >
        <span>{line}</span>
        <span style={{ color: C.accent }}>−1 PAIN</span>
      </div>
    ))}
  </div>
);

export const CardShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const n = heldBeat(CARD, t);
  const push = 1.03 + 0.05 * (t / CARD_SECONDS);

  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />

      {PHOTO_BEATS.has(n) ? <Photo n={n} push={push} /> : null}
      {BARS_BEATS.has(n) ? <Bars /> : null}
      {TWOX_BEATS.has(n) ? <TwoX /> : null}
      {LIST_BEATS.has(n) ? <List /> : null}

      <Kinetic lines={CARD} />
      <Music />
      <Narration src="voice/card/narration.mp3" />
    </AbsoluteFill>
  );
};
