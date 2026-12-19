import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Hand } from "./components/Hand";
import { WRINKLE } from "./timeline";

export const WrinkleShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Hand />
      </Camera>
      <Kinetic lines={WRINKLE} />
      <Music />
      <Narration src="voice/wrinkle/narration.mp3" />
    </AbsoluteFill>
  );
};
