import React from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Octopus } from "./components/Octopus";
import { activeLine, C, easeIn, easeOut, parseRow, prog, rand } from "./lib";
import { NARRATION } from "./timeline";

/** One continuous voice track, joined by scripts/generate-voice.mjs. */
const VOICE_LEVEL = 1.4;
const Narration: React.FC = () => (
  <Audio src={staticFile("voice/narration.mp3")} volume={VOICE_LEVEL} />
);

// Measured: the voice sits at 0.075 RMS and the CC0 bed at 0.30 RMS, so the bed
// is mixed at 0.02 — about 25 dB under the voice, a distant bed.
const MUSIC_LEVEL = 0.02;

/** CC0 lo-fi bed (uncle-sheepsky/duru-cc0-bgm), low under the voice, faded at both ends. */
const Music: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = durationInFrames / fps;
  const volume = (f: number) => {
    const t = f / fps;
    const fadeIn = Math.min(1, t / 1.2);
    const fadeOut = Math.min(1, Math.max(0, (total - t) / 2.5));
    return MUSIC_LEVEL * fadeIn * fadeOut;
  };
  return (
    <Audio
      src={staticFile("music/duru-roomscene-lofi.mp3")}
      volume={volume}
      loop
    />
  );
};

/** Paper grain as one small tile, shifted on twos so it never sits still. */
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="200" height="200" filter="url(#n)"/></svg>`,
)}")`;

const DOT = 40;

const Paper: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const held = Math.floor(frame / 2);
  const gx = Math.floor(rand(held * 1.31) * 200);
  const gy = Math.floor(rand(held * 2.17) * 200);
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${C.ink} 1.6px, transparent 2px)`,
          backgroundSize: `${DOT}px ${DOT}px`,
          backgroundPosition: `${(t * 4) % DOT}px ${(t * 6) % DOT}px`,
          opacity: 0.12,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(21,19,15,0) 50%, rgba(21,19,15,0.2) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: GRAIN,
          backgroundSize: "200px 200px",
          backgroundPosition: `${gx}px ${gy}px`,
          opacity: 0.1,
          mixBlendMode: "multiply",
        }}
      />
    </AbsoluteFill>
  );
};

/** One camera for the whole film: no cuts, it only pushes in and breathes. */
const Camera: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const p = t / (durationInFrames / fps);
  const scale = 1 + 0.055 * p;
  const x = Math.sin(t * 0.24) * 9;
  const y = -t * 2.2;
  return (
    <AbsoluteFill
      style={{
        transformOrigin: "540px 1330px",
        scale,
        translate: `${x}px ${y}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Key words on screen: a few, big, one accent word, words arrive one by one. */
const Kinetic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const line = activeLine(NARRATION, t);
  if (!line) {
    return null;
  }
  const rows = line.screen.map(parseRow);
  const longest = Math.max(
    ...rows.map((row) => row.reduce((n, w) => n + w.text.length + 1, -1)),
  );
  const fontSize = Math.min(166, Math.floor(940 / (0.55 * longest)));
  const isLast = line.id === NARRATION[NARRATION.length - 1].id;
  const exit = isLast ? 0 : prog(t, line.end - 0.3, line.end, easeIn);
  // Frame 0 is the thumbnail: the hook is already landed, the arms are alive.
  const lead = line.id === "01" ? -1 : 0.04;

  let index = 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        top: 150,
        width: 940,
        fontFamily:
          "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif",
        fontSize,
        lineHeight: 0.95,
        letterSpacing: "-0.02em",
        textTransform: "uppercase",
        color: C.ink,
        opacity: 1 - exit,
        translate: `0px ${-40 * exit}px`,
      }}
    >
      {rows.map((row, r) => (
        <div
          key={`${line.id}-${r}`}
          style={{
            whiteSpace: "nowrap",
            overflow: "hidden",
            paddingTop: "0.1em",
            paddingBottom: "0.05em",
          }}
        >
          {row.map((word, w) => {
            const at = line.start + lead + index * 0.09;
            index += 1;
            const p = prog(t, at, at + 0.55, easeOut);
            return (
              <span
                key={`${r}-${w}`}
                style={{
                  display: "inline-block",
                  color: word.accent ? C.accent : C.ink,
                  translate: `0px ${(1 - p) * 115}%`,
                  rotate: `${(1 - p) * 4}deg`,
                }}
              >
                {word.text}
                {w < row.length - 1 ? "\u00A0" : null}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const OctopusShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Octopus />
      </Camera>
      <Kinetic />
      <Music />
      <Narration />
    </AbsoluteFill>
  );
};
