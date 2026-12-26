import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Three } from "./components/Three";
import { THREE } from "./timeline";

export const ThreeShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Three />
      </Camera>
      <Kinetic lines={THREE} />
      <Music />
      <Narration src="voice/three/narration.mp3" />
    </AbsoluteFill>
  );
};
