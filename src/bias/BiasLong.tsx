import React from "react";
import {
  AbsoluteFill,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { activeLine, C, easeIn, easeOut, parseRow, prog } from "../lib";
import { Music, Narration } from "../sound";
import { CameraLong, PaperLong } from "../long/frames";
import { BIAS_LONG, BIAS_SECONDS, CHAPTER_BIAS_TITLES, chapterBiasOf } from "./timeline";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

const PHOTOS = [
  "stock/spot/pexels-image-31746945.jpg",
  "stock/spot/pexels-image-5175347.jpg",
  "stock/spot/pexels-image-6203497.jpg",
  "stock/spot/pixabay-image-4337143.jpg",
  "stock/spot/pixabay-image-4805541.jpg",
  "stock/spot/pixabay-image-8111071.jpg",
];

const HALFTONE = "radial-gradient(rgba(21,19,15,0.55) 1.2px, transparent 1.4px)";

/** A photograph taped onto the page. */
const Snip: React.FC<{ src: string; x: number; y: number; w: number; r: number }> = ({
  src,
  x,
  y,
  w,
  r,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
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

/** Two labelled bars, the way a stat card would draw a comparison. */
const Bars: React.FC<{
  rows: { label: string; value: number; colour: string }[];
  y: number;
}> = ({ rows, y }) => (
  <div style={{ position: "absolute", left: 1010, top: y, width: 820 }}>
    {rows.map((row) => (
      <div key={row.label} style={{ marginBottom: 42 }}>
        <div style={{ fontFamily: ANTON, fontSize: 38, letterSpacing: 2, color: C.ink, opacity: 0.65 }}>
          {row.label}
        </div>
        <div
          style={{
            marginTop: 12,
            height: 70,
            width: `${row.value}%`,
            background: row.colour,
            borderRadius: 12,
          }}
        />
      </div>
    ))}
  </div>
);

/** A card the checklist and the label devices are drawn on. */
const Card: React.FC<{ title: string; lines: string[] }> = ({ title, lines }) => (
  <div
    style={{
      position: "absolute",
      left: 1010,
      top: 260,
      width: 780,
      padding: 46,
      background: "rgba(21,19,15,0.05)",
      border: `3px solid ${C.ink}`,
      borderRadius: 26,
    }}
  >
    <div style={{ fontFamily: ANTON, fontSize: 30, letterSpacing: 2, color: C.accent }}>{title}</div>
    {lines.map((line, i) => (
      <div
        key={line}
        style={{
          marginTop: 26,
          display: "flex",
          gap: 18,
          alignItems: "center",
          fontFamily: ANTON,
          fontSize: 30,
          letterSpacing: 0.6,
          color: C.ink,
          opacity: 0.85,
        }}
      >
        <span style={{ color: C.accent }}>{i + 1}</span>
        {line}
      </div>
    ))}
  </div>
);

const DEVICES: Record<
  number,
  { kind: "photos" | "bars" | "card" | "gauge" | "crowd"; props?: unknown }
> = {
  1: { kind: "photos" },
  2: { kind: "bars", props: { rows: [
    { label: "SAW 10 → GUESSED 25%", value: 45, colour: C.ink },
    { label: "SAW 65 → GUESSED 45%", value: 80, colour: C.accent },
  ] } },
  3: { kind: "bars", props: { rows: [
    { label: "PLANE CRASH", value: 35, colour: C.accent },
    { label: "CAR CRASH", value: 92, colour: C.ink },
  ] } },
  4: { kind: "bars", props: { rows: [
    { label: "SAID IT AFTER", value: 90, colour: C.ink },
    { label: "SAID IT BEFORE", value: 30, colour: C.accent },
  ] } },
  5: { kind: "photos" },
  6: { kind: "card", props: { title: "THE RECEIPT", lines: ["MONEY PAID", "HOURS SPENT", "THE STORY YOU TELL", "NO LONGER A REASON"] } },
  7: { kind: "crowd" },
  8: { kind: "gauge" },
  9: { kind: "crowd" },
  10: { kind: "bars", props: { rows: [
    { label: "FAST — SYSTEM ONE", value: 95, colour: C.accent },
    { label: "SLOW — SYSTEM TWO", value: 30, colour: C.ink },
  ] } },
  11: { kind: "card", props: { title: "THE CHECKLIST", lines: ["WHAT WOULD CHANGE MY MIND", "WRITE IT BEFORE", "WHAT WOULD HAVE TO BE TRUE", "THE PRICE FIRST", "ASSUME IT FAILED", "SCORE YOUR PREDICTIONS"] } },
  12: { kind: "photos" },
};

const Device: React.FC<{ chapter: number; t: number }> = ({ chapter, t }) => {
  const device = DEVICES[chapter];
  const start = (chapter - 1) * 14 + 0.5;
  void start;

  if (device.kind === "photos") {
    const a = PHOTOS[(chapter * 2) % PHOTOS.length];
    const b = PHOTOS[(chapter * 2 + 1) % PHOTOS.length];
    return (
      <>
        <Snip src={a} x={1040} y={250} w={440} r={-3} />
        <Snip src={b} x={1420} y={470} w={380} r={4} />
      </>
    );
  }
  if (device.kind === "bars") {
    const { rows } = device.props as { rows: { label: string; value: number; colour: string }[] };
    return <Bars rows={rows} y={300} />;
  }
  if (device.kind === "card") {
    const { title, lines } = device.props as { title: string; lines: string[] };
    return <Card title={title} lines={lines} />;
  }
  if (device.kind === "gauge") {
    const ring = 2 * Math.PI * 190;
    const value = 0.9;
    return (
      <div style={{ position: "absolute", left: 1080, top: 260, width: 460, height: 460 }}>
        <svg viewBox="0 0 460 460" width={460} height={460}>
          <circle cx={230} cy={230} r={190} fill="none" stroke={C.ink} strokeOpacity={0.12} strokeWidth={34} />
          <circle
            cx={230}
            cy={230}
            r={190}
            fill="none"
            stroke={C.accent}
            strokeWidth={34}
            strokeLinecap="round"
            strokeDasharray={`${ring * value} ${ring}`}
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
            fontSize: 120,
            color: C.ink,
          }}
        >
          90%
        </div>
        <div style={{ marginTop: 26, fontFamily: ANTON, fontSize: 34, letterSpacing: 2, color: C.ink, opacity: 0.65 }}>
          HOW SURE THEY FELT
        </div>
      </div>
    );
  }
  // crowd: a ring of heads, all looking one way
  const dots = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + t * 0.2;
    return { x: 1420 + 300 * Math.cos(a), y: 560 + 240 * Math.sin(a) };
  });
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {dots.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={22} fill={i === 0 ? C.accent : C.ink} opacity={i === 0 ? 0.95 : 0.6} />
      ))}
      <circle cx={1420} cy={560} r={54} fill="none" stroke={C.accent} strokeWidth={6} opacity={0.4} />
    </svg>
  );
};

const BiasLines: React.FC<{ line: (typeof BIAS_LONG)[number]; t: number }> = ({ line, t }) => {
  const rows = line.screen.map(parseRow);
  const longest = Math.max(...rows.map((row) => row.reduce((n, w) => n + w.text.length + 1, -1)));
  const fontSize = Math.min(150, Math.floor(900 / (0.55 * longest)));
  const isFirst = line.id === BIAS_LONG[0].id;
  const isLast = line.id === BIAS_LONG[BIAS_LONG.length - 1].id;
  const exit = isLast ? 0 : prog(t, line.end - 0.3, line.end, easeIn);
  const lead = isFirst ? -1 : 0.04;
  let index = 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        top: 190,
        width: 900,
        fontFamily: ANTON,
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
        <div key={`${line.id}-${r}`} style={{ whiteSpace: "nowrap", overflow: "hidden", paddingTop: "0.1em", paddingBottom: "0.05em" }}>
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

const Stationary: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ position: "absolute", left: 0, top: 0 }}>{children}</AbsoluteFill>
);

export const BiasLong: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const line = activeLine(BIAS_LONG, t);
  const chapter = line ? chapterBiasOf(line.id) : 1;
  const progress = Math.min(1, t / BIAS_SECONDS);

  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <PaperLong />
      <Stationary>
        <Device chapter={chapter} t={t} />
      </Stationary>
      <CameraLong>
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 64,
            fontFamily: ANTON,
            fontSize: 40,
            letterSpacing: "0.04em",
            color: C.ink,
            opacity: 0.85,
          }}
        >
          <span style={{ color: C.accent }}>{chapter < 10 ? `0${chapter}` : chapter}</span>
          {` / 12  —  ${CHAPTER_BIAS_TITLES[chapter - 1]}`}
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
        {line ? <BiasLines line={line} t={t} /> : null}
      </CameraLong>
      <Music />
      <Narration src="voice/bias/narration.mp3" />
    </AbsoluteFill>
  );
};
