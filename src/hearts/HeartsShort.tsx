import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, Kinetic, Paper } from "../frames";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { OctopusHearts } from "./components/OctopusHearts";
import { HEARTS } from "./timeline";

export const HeartsShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <Paper />
      <Camera>
        <OctopusHearts />
      </Camera>
      <Kinetic lines={HEARTS} />
      <Music />
      <Narration src="voice/hearts/narration.mp3" />
    </AbsoluteFill>
  );
};
