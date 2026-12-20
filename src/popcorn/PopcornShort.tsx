import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Kernel } from "./components/Kernel";
import { POPCORN } from "./timeline";

export const PopcornShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Kernel />
      </Camera>
      <Kinetic lines={POPCORN} />
      <Music />
      <Narration src="voice/popcorn/narration.mp3" />
    </AbsoluteFill>
  );
};
