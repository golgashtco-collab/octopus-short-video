import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Stomach } from "./components/Stomach";
import { STOMACH } from "./timeline";

export const StomachShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Stomach />
      </Camera>
      <Kinetic lines={STOMACH} />
      <Music />
      <Narration src="voice/stomach/narration.mp3" />
    </AbsoluteFill>
  );
};
