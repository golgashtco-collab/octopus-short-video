import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { C, easeIn, easeOut, parseRow, prog, rand } from "../lib";
import { CHAPTER_TITLES, chapterOf, LONG_SECONDS, TIME_LONG, type LongLine } from "./timeline";

/** The same paper grain, still shifted on twos. */
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="200" height="200" filter="url(#n)"/></svg>`,
)}")`;

const DOT = 40;

/** Landscape paper: cream ground, drifting dots, vignette, film grain. */
export const PaperLong: React.FC = () => {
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
            "radial-gradient(ellipse at 50% 45%, rgba(21,19,15,0) 46%, rgba(21,19,15,0.2) 100%)",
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

/** One camera for the whole film, now in 16:9: it only breathes. */
export const CameraLong: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const p = t / (durationInFrames / fps);
  const scale = 1 + 0.03 * p;
  const x = Math.sin(t * 0.2) * 7;
  const y = Math.sin(t * 0.27) * 5 - 2 * p;
  return (
    <AbsoluteFill
      style={{
        transformOrigin: "960px 540px",
        scale,
        translate: `${x}px ${y}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Chapter label and progress at the top, key words big at the left. */
export const KineticLong: React.FC<{ lines: readonly LongLine[] }> = ({
  lines,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const line = lines.find((l) => t >= l.start && t < l.end) ?? null;
  const progress = Math.min(1, t / LONG_SECONDS);

  const chapter = line ? chapterOf(line.id) : 1;
  let index = 0;

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 64,
          fontFamily:
            "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif",
          fontSize: 40,
          letterSpacing: "0.04em",
          color: C.ink,
          opacity: 0.85,
        }}
      >
        <span style={{ color: C.accent }}>0{chapter}</span>
        {` / 06  —  ${CHAPTER_TITLES[chapter - 1]}`}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          height: 8,
          width: 1920 * progress,
          background: C.accent,
        }}
      />
      {line ? (
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 190,
            width: 900,
            fontFamily:
              "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif",
            fontSize: Math.min(
              150,
              Math.floor(
                900 /
                  (0.55 *
                    Math.max(
                      ...line.screen.map((row) =>
                        row.replace(/\*/g, "").length,
                      ),
                    )),
              ),
            ),
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            color: C.ink,
            opacity:
              1 -
              (line.id === TIME_LONG[TIME_LONG.length - 1].id
                ? 0
                : prog(t, line.end - 0.3, line.end, easeIn)),
          }}
        >
          {line.screen.map((row, r) => (
            <div
              key={`${line.id}-${r}`}
              style={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                paddingTop: "0.1em",
                paddingBottom: "0.05em",
              }}
            >
              {parseRow(row).map((word, w) => {
                const at = line.start + (line.id === "01" ? -1 : 0.04) + index * 0.09;
                index += 1;
                const p = prog(t, at, at + 0.55, easeOut);
                return (
                  <span
                    key={w}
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
      ) : null}
    </>
  );
};

export { TIME_LONG };
