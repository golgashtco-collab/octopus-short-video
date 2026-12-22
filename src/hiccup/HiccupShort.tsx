import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Hiccup } from "./components/Hiccup";
import { HICCUP } from "./timeline";

export const HiccupShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <Hiccup />
      </Camera>
      <Kinetic lines={HICCUP} />
      <Music />
      <Narration src="voice/hiccup/narration.mp3" />
    </AbsoluteFill>
  );
};
