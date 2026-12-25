import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Spot } from "./components/Spot";
import { SPOT } from "./timeline";

export const SpotShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Spot />
      </Camera>
      <Kinetic lines={SPOT} />
      <Music />
      <Narration src="voice/spot/narration.mp3" />
    </AbsoluteFill>
  );
};
