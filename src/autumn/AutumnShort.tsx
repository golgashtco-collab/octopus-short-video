import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Leaf } from "./components/Leaf";
import { AUTUMN } from "./timeline";

export const AutumnShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Leaf />
      </Camera>
      <Kinetic lines={AUTUMN} />
      <Music />
      <Narration src="voice/autumn/narration.mp3" />
    </AbsoluteFill>
  );
};
