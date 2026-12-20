import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Onion } from "./components/Onion";
import { ONION } from "./timeline";

export const OnionShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Onion />
      </Camera>
      <Kinetic lines={ONION} />
      <Music />
      <Narration src="voice/onion/narration.mp3" />
    </AbsoluteFill>
  );
};
