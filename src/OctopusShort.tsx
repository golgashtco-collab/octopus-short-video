import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Octopus } from "./components/Octopus";
import { activeLine, lineOpacity, lineRise, smooth, window01 } from "./lib";
import { CAPTIONS, HEIGHT, HOOK, TAGS, WIDTH } from "./timeline";

const TimedText: React.FC<{
  track: typeof HOOK;
  style: React.CSSProperties;
  fontSize: number;
  color?: string;
}> = ({ track, style, fontSize, color = "#f4f7fa" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  const line = activeLine(track, seconds);
  if (!line) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        textAlign: "center",
        color,
        fontSize,
        fontWeight: 900,
        lineHeight: 1.22,
        textShadow: "0 4px 0 rgba(0,0,0,0.25)",
        opacity: lineOpacity(seconds, line.start, line.end),
        translate: `0px ${lineRise(seconds, line.start)}px`,
        ...style,
      }}
    >
      {line.text}
    </div>
  );
};

const Bubbles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  return (
    <g>
      {Array.from({ length: 22 }, (_, i) => {
        const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
        const r2 = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1;
        const y = ((r1 * HEIGHT - seconds * (14 + r1 * 22)) % HEIGHT + HEIGHT) % HEIGHT;
        return (
          <circle
            key={i}
            cx={60 + r2 * 960}
            cy={y}
            r={6 + r1 * 18}
            fill="#9ff0f5"
            opacity={0.08 + r2 * 0.14}
          />
        );
      })}
    </g>
  );
};

const NeuronCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  const value = Math.round(
    500 *
      interpolate(seconds, [6, 12], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      }),
  );
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 120,
        textAlign: "center",
        fontSize: 110,
        fontWeight: 900,
        color: "#ffd166",
        opacity: window01(seconds, 6, 14.6, 0.4),
      }}
    >
      {value}M neurons
    </div>
  );
};

const TwoThirdsBars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  const grow = interpolate(seconds, [13.5, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const bar = (
    left: number,
    height: number,
    color: string,
    label: string,
  ) => (
    <div style={{ position: "absolute", left, bottom: 520 }}>
      <div
        style={{
          position: "absolute",
          bottom: height + 88,
          left: -40,
          right: -40,
          textAlign: "center",
          fontSize: 38,
          fontWeight: 900,
          color: "#f4f7fa",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      <div
        style={{
          width: 130,
          height: height,
          background: color,
          borderRadius: "12px 12px 0 0",
        }}
      />
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: window01(seconds, 13, 19.8, 0.4) }}>
      {bar(390, 90 * grow, "#ffd166", "1/3 HEAD")}
      {bar(560, 180 * grow, "#9ff0f5", "2/3 ARMS")}
    </AbsoluteFill>
  );
};

const Brain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  const opacity = window01(seconds, 46, 58.5, 0.5);
  return (
    <g opacity={opacity} transform="translate(270 470)">
      <circle r={66} fill="none" stroke="#ffd166" strokeWidth={8} />
      <path
        d="M-34 -6 Q-30 -36 0 -30 Q30 -36 34 -6 Q40 20 14 26 Q0 40 -14 26 Q-40 20 -34 -6 Z"
        fill="none"
        stroke="#ffd166"
        strokeWidth={6}
      />
      <text
        y={112}
        textAnchor="middle"
        fontSize={40}
        fontWeight={900}
        fill="#ffd166"
        fontFamily="Arial"
      >
        BRAIN
      </text>
    </g>
  );
};

const QuestionMark: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 620,
        textAlign: "center",
        fontSize: 760,
        fontWeight: 900,
        lineHeight: 1,
        color: "#ffd166",
        opacity: window01(seconds, 52, 58.5, 0.5) * 0.35,
      }}
    >
      ?
    </div>
  );
};

export const OctopusShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const seconds = frame / fps;

  const camScale = 1 + 0.035 * smooth(seconds / (durationInFrames / fps));
  const camX = Math.sin(seconds * 0.35) * 8;
  const camY = -seconds * 2.5;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, #0c2233, #06131d 75%)",
        fontFamily: '"Helvetica Neue", Arial, sans-serif',
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: WIDTH,
          height: HEIGHT,
          transformOrigin: "540px 960px",
          scale: camScale,
          translate: `${camX}px ${camY}px`,
        }}
      >
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          width={WIDTH}
          height={HEIGHT}
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <Bubbles />
          <Octopus />
          <Brain />
        </svg>
      </div>

      <QuestionMark />
      <NeuronCounter />
      <TwoThirdsBars />

      <TimedText track={HOOK} fontSize={86} style={{ top: 330 }} />
      <TimedText
        track={TAGS}
        fontSize={46}
        color="#ffd166"
        style={{ top: 1330, letterSpacing: 3 }}
      />
      <TimedText track={CAPTIONS} fontSize={50} style={{ bottom: 190 }} />
    </AbsoluteFill>
  );
};