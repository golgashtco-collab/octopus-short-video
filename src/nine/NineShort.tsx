import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Nine } from "./components/Nine";
import { NINE } from "./timeline";

export const NineShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Nine />
      </Camera>
      <Kinetic lines={NINE} />
      <Music />
      <Narration src="voice/nine/narration.mp3" />
    </AbsoluteFill>
  );
};
