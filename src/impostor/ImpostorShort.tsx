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
import { C, easeOut, prog } from "../lib";
import { Music, Narration } from "../sound";
import { IMPOSTOR, beat } from "./timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

/** Real photographs from Pixabay and Pexels, treated as paper scraps. */
const PHOTOS = [
  "stock/spot/pexels-image-31746945.jpg",
  "stock/spot/pexels-image-5175347.jpg",
  "stock/spot/pexels-image-6203497.jpg",
  "stock/spot/pixabay-image-4337143.jpg",
  "stock/spot/pixabay-image-4805541.jpg",
  "stock/spot/pixabay-image-8111071.jpg",
];

/** The print grain that turns a photograph into a newspaper cutout. */
const HALFTONE = "radial-gradient(rgba(21,19,15,0.55) 1.2px, transparent 1.4px)";

/** A photograph taped onto the page: white border, a shadow, a strip of tape. */
const Snip: React.FC<{
  src: string;
  x: number;
  y: number;
  w: number;
  r: number;
  opacity: number;
  jitter: number;
}> = ({ src, x, y, w, r, opacity, jitter }) => {
  if (opacity <= 0.01) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        opacity,
        rotate: `${r + jitter}deg`,
        background: "#F7F2E6",
        padding: 16,
        paddingBottom: 46,
        boxShadow: "0 18px 40px rgba(21,19,15,0.28)",
      }}
    >
      <div style={{ position: "relative", width: "100%", height: w * 0.72 }}>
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
          top: -16,
          width: 96,
          height: 30,
          translate: "-50% 0",
          rotate: "-4deg",
          background: "rgba(225,74,43,0.55)",
        }}
      />
    </div>
  );
};

/** The seventy percent, drawn as a ring with a single accent arc. */
const Gauge: React.FC<{ on: number; value: number }> = ({ on, value }) => {
  if (on <= 0.01) {
    return null;
  }
  const r = 190;
  const ring = 2 * Math.PI * r;
  return (
    <div
      style={{
        position: "absolute",
        left: 540 - 230,
        top: 1000,
        width: 460,
        height: 460,
        opacity: on,
      }}
    >
      <svg viewBox="0 0 460 460" width={460} height={460}>
        <circle
          cx={230}
          cy={230}
          r={r}
          fill="none"
          stroke={C.ink}
          strokeOpacity={0.12}
          strokeWidth={34}
        />
        <circle
          cx={230}
          cy={230}
          r={r}
          fill="none"
          stroke={C.accent}
          strokeWidth={34}
          strokeLinecap="round"
          strokeDasharray={`${(ring * value) / 100} ${ring}`}
          transform="rotate(-90 230 230)"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: ANTON,
          fontSize: 150,
          letterSpacing: -2,
          color: C.ink,
        }}
      >
        {Math.round(value)}%
      </div>
    </div>
  );
};

/** Outside against inside: a photo on the left, the drafts on the right. */
const Split: React.FC<{ on: number; src: string }> = ({ on, src }) => {
  if (on <= 0.01) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        top: 980,
        width: 940,
        opacity: on,
      }}
    >
      <div style={{ display: "flex", gap: 30 }}>
        <div style={{ width: 450 }}>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 40,
              letterSpacing: 2,
              color: C.ink,
              opacity: 0.65,
              marginBottom: 14,
            }}
          >
            WHAT THEY SEE
          </div>
          <div style={{ position: "relative", height: 300 }}>
            <Img
              src={staticFile(src)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "grayscale(1) contrast(1.15)",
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
        <div style={{ width: 440 }}>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 40,
              letterSpacing: 2,
              color: C.accent,
              marginBottom: 14,
            }}
          >
            WHAT YOU SEE
          </div>
          <div
            style={{
              height: 300,
              border: `5px dashed ${C.ink}`,
              opacity: 0.75,
              padding: 20,
            }}
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                style={{
                  height: 14,
                  marginBottom: 22,
                  width: `${65 + ((i * 37) % 35)}%`,
                  background: C.ink,
                  opacity: 0.25 + 0.08 * i,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/** The two cuts the film keeps coming back to. */
const Cuts: React.FC<{ on: number }> = ({ on }) => {
  if (on <= 0.01) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        top: 1380,
        width: 920,
        opacity: on,
        fontFamily: ANTON,
      }}
    >
      {[
        { label: "YOUR ROUGH CUT", width: 920, colour: C.ink, alpha: 0.22 },
        { label: "THEIR FINAL CUT", width: 610, colour: C.accent, alpha: 0.95 },
      ].map((row) => (
        <div key={row.label} style={{ marginBottom: 34 }}>
          <div
            style={{
              fontSize: 40,
              letterSpacing: 2,
              color: C.ink,
              opacity: 0.62,
            }}
          >
            {row.label}
          </div>
          <div
            style={{
              marginTop: 12,
              height: 52,
              width: row.width,
              background: row.colour,
              opacity: row.alpha,
              borderRadius: 12,
            }}
          />
        </div>
      ))}
    </div>
  );
};

/**
 * Episode 26. Each beat shows exactly one plate: a photograph or a motion
 * graphic. The plate is picked from the beat in force, so it switches on the
 * exact frame the beat starts and the two never share the screen.
 */
const PHOTO_A = new Set([1, 2, 3, 4]);
const PHOTO_B = new Set([5, 6]);
const GAUGE_BEATS = new Set([7, 8, 9, 10]);
const SPLIT_BEATS = new Set([11, 12]);
const CUTS_BEATS = new Set([13, 14, 15]);
const PHOTO_D = new Set([16, 17]);
const PHOTO_E = new Set([18, 19, 20]);

export const ImpostorShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // handmade motion: transforms step at eight frames a second
  const q = Math.floor(t * 8) / 8;
  const jitter = ((q * 37) % 3) * 0.4 - 0.6;

  const n = heldBeat(IMPOSTOR, t);

  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />

      {PHOTO_A.has(n) ? (
        <Snip src={PHOTOS[0]} x={70} y={930} w={430} r={-4} opacity={1} jitter={jitter} />
      ) : null}
      {PHOTO_B.has(n) ? (
        <Snip src={PHOTOS[1]} x={540} y={1010} w={410} r={3.5} opacity={1} jitter={-jitter} />
      ) : null}
      {GAUGE_BEATS.has(n) ? (
        <Gauge on={1} value={70 * prog(t, beat("07").start, beat("07").start + 1.1, easeOut)} />
      ) : null}
      {SPLIT_BEATS.has(n) ? <Split on={1} src={PHOTOS[2]} /> : null}
      {CUTS_BEATS.has(n) ? <Cuts on={1} /> : null}
      {PHOTO_D.has(n) ? (
        <Snip src={PHOTOS[4]} x={520} y={1040} w={420} r={-2} opacity={1} jitter={jitter} />
      ) : null}
      {PHOTO_E.has(n) ? (
        <Snip src={PHOTOS[5]} x={110} y={1010} w={380} r={5} opacity={1} jitter={-jitter} />
      ) : null}

      <Kinetic lines={IMPOSTOR} />
      <Music />
      <Narration src="voice/impostor/narration.mp3" />
    </AbsoluteFill>
  );
};
