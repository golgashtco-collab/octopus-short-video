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

/** The photo behind the words, crossfaded and washed in paper. */
const Photos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const per = 6;
  const index = Math.min(
    PHOTOS.length - 1,
    Math.floor(t / per),
  );
  const within = (t % per) / per;
  const mix = prog(within, 0.82, 1, easeOut);

  const show = (i: number) => (i === index ? 1 : i === index - 1 ? mix : 0);

  return (
    <AbsoluteFill>
      {PHOTOS.map((path, i) => {
        const opacity = show(i);
        return opacity > 0.01 ? (
          <Img
            key={path}
            src={staticFile(path)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: opacity * 0.42,
              filter: "grayscale(0.65) contrast(1.05)",
            }}
          />
        ) : null;
      })}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${C.paper} 0%, rgba(241,235,221,0.72) 45%, rgba(241,235,221,0.92) 100%)`,
        }}
      />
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
      <Photos />
      <Camera>
        <Paper />
        <Cuts t={t} />
      </Camera>
      <Kinetic lines={IMPOSTOR} />
      <Music />
      <Narration src="voice/impostor/narration.mp3" />
    </AbsoluteFill>
  );
};
