import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../lib";
import { PaperLong } from "../long/frames";

const ANTON = "'Anton', Impact, 'Arial Narrow', 'Liberation Sans', sans-serif";

/** One mark for the whole channel: a cream letter in an ink disc, accent bar under it. */
export const Mark: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ position: "relative", width: size, height: size, flex: "0 0 auto" }}>
    <div
      style={{
        position: "absolute",
        left: "7.5%",
        top: "7.5%",
        width: "85%",
        height: "85%",
        borderRadius: "50%",
        background: C.ink,
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: ANTON,
          fontSize: size * 0.56,
          lineHeight: 1,
          color: C.cream,
          marginTop: -size * 0.05,
        }}
      >
        E
      </div>
      <div
        style={{
          width: size * 0.24,
          height: size * 0.05,
          borderRadius: size * 0.025,
          background: C.accent,
          marginTop: size * 0.03,
        }}
      />
    </div>
  </div>
);

/** Channel avatar, 800 x 800: the mark on paper, cropped to a circle by YouTube. */
export const BrandLogo: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, rgba(21,19,15,0) 52%, rgba(21,19,15,0.18) 100%)",
      }}
    />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <Mark size={620} />
    </AbsoluteFill>
  </AbsoluteFill>
);

/** Channel banner, 2560 x 1440: the lock-up sits in the 1546 x 423 safe area. */
export const BrandBanner: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
    <PaperLong />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 80 }}>
        <Mark size={330} />
        <div>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 150,
              lineHeight: 0.94,
              letterSpacing: "-0.01em",
              color: C.ink,
            }}
          >
            EVERYDAY
          </div>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 150,
              lineHeight: 0.94,
              letterSpacing: "-0.01em",
              color: C.accent,
            }}
          >
            EXPLAINED
          </div>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 38,
              letterSpacing: "0.06em",
              color: C.ink,
              opacity: 0.72,
              marginTop: 34,
            }}
          >
            EVERYDAY THINGS. STRANGE ANSWERS.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
