import React from "react";
import {
  AbsoluteFill,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C, easeOut, prog } from "../lib";
import { Music, Narration } from "../sound";
import { CARD, beat } from "./timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";
const HALFTONE = "radial-gradient(rgba(21,19,15,0.55) 1.2px, transparent 1.4px)";

/** Fresh photographs for this episode, fetched by its own topic queries. */
const PHOTOS = [
  "stock/card/image-1.jpg",
  "stock/card/image-2.jpg",
  "stock/card/image-3.jpg",
  "stock/card/image-4.jpg",
];

const win = (t: number, from: string, to: string) =>
  prog(t, beat(from).start, beat(from).start + 0.5, easeOut) *
  (1 - prog(t, beat(to).start, beat(to).start + 0.5));

/** A photograph taped onto the page, in four prints across the film. */
const Snip: React.FC<{ src: string; x: number; y: number; w: number; r: number; opacity: number }> = ({
  src,
  x,
  y,
  w,
  r,
  opacity,
}) =>
  opacity <= 0.01 ? null : (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        opacity,
        rotate: `${r}deg`,
        background: "#F7F2E6",
        padding: 14,
        paddingBottom: 40,
        boxShadow: "0 18px 40px rgba(21,19,15,0.28)",
      }}
    >
      <div style={{ position: "relative", width: "100%", height: w * 0.7 }}>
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
    </div>
  );

const Bars: React.FC<{ on: number }> = ({ on }) =>
  on <= 0.01 ? null : (
    <div style={{ position: "absolute", left: 80, top: 1080, width: 920, opacity: on }}>
      {[
        { label: "CASH — THE PAIN IS NOW", value: 92, colour: C.accent },
        { label: "CARD — THE PAIN IS LATER", value: 28, colour: C.ink },
      ].map((row) => (
        <div key={row.label} style={{ marginBottom: 40 }}>
          <div style={{ fontFamily: ANTON, fontSize: 36, letterSpacing: 1.6, color: C.ink, opacity: 0.65 }}>
            {row.label}
          </div>
          <div
            style={{
              marginTop: 10,
              height: 66,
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

const TwoX: React.FC<{ on: number }> = ({ on }) =>
  on <= 0.01 ? null : (
    <div
      style={{
        position: "absolute",
        left: 80,
        top: 1080,
        width: 920,
        opacity: on,
        textAlign: "center",
      }}
    >
      <div style={{ fontFamily: ANTON, fontSize: 300, lineHeight: 1, color: C.accent }}>2×</div>
      <div style={{ fontFamily: ANTON, fontSize: 40, letterSpacing: 2, color: C.ink, opacity: 0.7 }}>
        THE SAME ITEM, PAID BY CARD
      </div>
    </div>
  );

const List: React.FC<{ on: number }> = ({ on }) =>
  on <= 0.01 ? null : (
    <div
      style={{
        position: "absolute",
        left: 90,
        top: 1020,
        width: 900,
        opacity: on,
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
            fontSize: 38,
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

  const q = Math.floor(t * 8) / 8;
  const jitter = ((q * 41) % 3) * 0.35 - 0.5;
  void jitter;

  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />

      <Snip src={PHOTOS[0]} x={110} y={960} w={420} r={-3} opacity={win(t, "01", "06")} />
      <Snip src={PHOTOS[1]} x={540} y={1040} w={400} r={4} opacity={win(t, "05", "11")} />
      <Snip src={PHOTOS[2]} x={120} y={1020} w={400} r={3} opacity={win(t, "10", "16")} />
      <Snip src={PHOTOS[3]} x={540} y={980} w={420} r={-4} opacity={win(t, "15", "20")} />

      <Bars on={win(t, "03", "08")} />
      <TwoX on={win(t, "07", "11")} />
      <List on={win(t, "12", "16")} />

      <Camera>
        <div style={{ position: "absolute", inset: 0, rotate: `${jitter}deg` }} />
      </Camera>

      <Kinetic lines={CARD} />
      <Music />
      <Narration src="voice/card/narration.mp3" />
    </AbsoluteFill>
  );
};
