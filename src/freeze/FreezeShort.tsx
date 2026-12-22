import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { BrainFreeze } from "./components/BrainFreeze";
import { FREEZE } from "./timeline";

export const FreezeShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <BrainFreeze />
      </Camera>
      <Kinetic lines={FREEZE} />
      <Music />
      <Narration src="voice/freeze/narration.mp3" />
    </AbsoluteFill>
  );
};
