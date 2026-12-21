import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Bread } from "./components/Bread";
import { BREAD } from "./timeline";

export const BreadShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Bread />
      </Camera>
      <Kinetic lines={BREAD} />
      <Music />
      <Narration src="voice/bread/narration.mp3" />
    </AbsoluteFill>
  );
};
