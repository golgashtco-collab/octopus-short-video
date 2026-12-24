import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Scoreboard } from "./components/Scoreboard";
import { CameraLong, KineticMargin, PaperLong } from "./frames";
import { MARGIN_LONG } from "./timeline";

export const MarginLong: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <PaperLong />
      <CameraLong>
        <Scoreboard />
      </CameraLong>
      <KineticMargin lines={MARGIN_LONG} />
      <Music />
      <Narration src="voice/margin/narration.mp3" />
    </AbsoluteFill>
  );
};
