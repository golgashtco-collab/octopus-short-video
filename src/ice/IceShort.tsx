import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Ice } from "./components/Ice";
import { ICE } from "./timeline";

export const IceShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Ice />
      </Camera>
      <Kinetic lines={ICE} />
      <Music />
      <Narration src="voice/ice/narration.mp3" />
    </AbsoluteFill>
  );
};
