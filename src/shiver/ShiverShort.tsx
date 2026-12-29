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
import { SHIVER, SHIVER_SECONDS } from "./timeline";

const HALFTONE = "radial-gradient(rgba(21,19,15,0.55) 1.2px, transparent 1.4px)";

/** Episode 30. One photograph per beat, chosen by the line that is being spoken. */
const photoOf = (n: number) => `stock/shiver/image-${(n - 1) * 3 + 1}.jpg`;

export const ShiverShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Exactly one photograph on screen at all times. It changes on the first
  // frame of the beat it belongs to and holds until the next beat starts —
  // no fade, no gap, no jump back to beat one.
  const n = heldBeat(SHIVER, t);
  const push = 1.03 + 0.05 * (t / SHIVER_SECONDS);

  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />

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

      <Kinetic lines={SHIVER} />
      <Music />
      <Narration src="voice/shiver/narration.mp3" />
    </AbsoluteFill>
  );
};
