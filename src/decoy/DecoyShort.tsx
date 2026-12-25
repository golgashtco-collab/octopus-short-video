import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Decoy } from "./components/Decoy";
import { DECOY } from "./timeline";

export const DecoyShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Decoy />
      </Camera>
      <Kinetic lines={DECOY} />
      <Music />
      <Narration src="voice/decoy/narration.mp3" />
    </AbsoluteFill>
  );
};
