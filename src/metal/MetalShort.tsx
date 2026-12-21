import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Metal } from "./components/Metal";
import { METAL } from "./timeline";

export const MetalShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Metal />
      </Camera>
      <Kinetic lines={METAL} />
      <Music />
      <Narration src="voice/metal/narration.mp3" />
    </AbsoluteFill>
  );
};
