import React from "react";
import { AbsoluteFill } from "remotion";
import { Octopus } from "./components/Octopus";
import { Camera, Kinetic, Paper } from "./frames";
import { C } from "./lib";
import { Music, Narration } from "./sound";
import { NARRATION } from "./timeline";

export const OctopusShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Octopus />
      </Camera>
      <Kinetic lines={NARRATION} />
      <Music />
      <Narration />
    </AbsoluteFill>
  );
};
