import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Sunset } from "./components/Sunset";
import { SUNSET } from "./timeline";

export const SunsetShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Sunset />
      </Camera>
      <Kinetic lines={SUNSET} />
      <Music />
      <Narration src="voice/sunset/narration.mp3" />
    </AbsoluteFill>
  );
};
