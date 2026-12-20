import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Stage } from "./components/Stage";
import { CameraLong, KineticLong, PaperLong } from "./frames";
import { TIME_LONG } from "./timeline";

export const TimeLong: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <PaperLong />
      <CameraLong>
        <Stage />
      </CameraLong>
      <KineticLong lines={TIME_LONG} />
      <Music />
      <Narration src="voice/long/narration.mp3" />
    </AbsoluteFill>
  );
};
