import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C, easeOut, prog } from "../lib";
import { Music, Narration } from "../sound";
import { IMPOSTOR, beat } from "./timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

/** Real photographs from Pixabay and Pexels, one per act of the film. */
const PHOTOS = [
  "stock/spot/pexels-image-31746945.jpg",
  "stock/spot/pexels-image-5175347.jpg",
  "stock/spot/pexels-image-6203497.jpg",
  "stock/spot/pixabay-image-4337143.jpg",
];

/** The photo on the paper: faded in, multiplied onto it, and washed back
 * toward the same cream so it reads as a print on the page, not a screen. */
const Photos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const per = 6;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ mixBlendMode: "multiply" }}>
        {PHOTOS.map((path, i) => {
          const start = i * per;
          const fadeIn =
            i === 0 ? 1 : prog(t, start, start + 1.1, easeOut);
          const fadeOut =
            1 -
            prog(t, start + per, start + per + 1.1, easeOut) *
              (i === PHOTOS.length - 1 ? 0 : 1);
          const opacity = fadeIn * fadeOut * 0.9;
          if (opacity <= 0.01) {
            return null;
          }
          return (
            <Img
              key={path}
              src={staticFile(path)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity,
                transform: `scale(${1.04 + 0.05 * (((t - start) % per) / per)})`,
                filter: "grayscale(1) contrast(1.12) brightness(1.05)",
              }}
            />
          );
        })}
      </AbsoluteFill>
      {/* wash it back to the colour of the paper */}
      <AbsoluteFill style={{ background: C.paper, opacity: 0.58 }} />
    </AbsoluteFill>
  );
};

/** The two cuts: the one you remember making, and the one the room saw. */
const Cuts: React.FC<{ t: number }> = ({ t }) => {
  const on = prog(t, beat("12").start, beat("12").start + 0.5, easeOut);
  const out = 1 - prog(t, beat("16").start, beat("16").start + 0.5);
  if (on * out < 0.02) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        top: 1120,
        width: 900,
        opacity: on * out,
        fontFamily: ANTON,
      }}
    >
      {[
        { label: "YOUR ROUGH CUT", width: 900, colour: C.ink, alpha: 0.25 },
        { label: "THEIR FINAL CUT", width: 620, colour: C.accent, alpha: 0.9 },
      ].map((row, i) => (
        <div key={row.label} style={{ marginBottom: 44 }}>
          <div
            style={{
              fontSize: 40,
              letterSpacing: 2,
              color: C.ink,
              opacity: 0.6,
            }}
          >
            {row.label}
          </div>
          <div
            style={{
              marginTop: 14,
              height: 54,
              width: row.width,
              background: row.colour,
              opacity: row.alpha,
              borderRadius: 14,
            }}
          />
        </div>
      ))}
    </div>
  );
};

export const ImpostorShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Photos />
      <Camera>
        <Cuts t={t} />
      </Camera>
      <Kinetic lines={IMPOSTOR} />
      <Music />
      <Narration src="voice/impostor/narration.mp3" />
    </AbsoluteFill>
  );
};
