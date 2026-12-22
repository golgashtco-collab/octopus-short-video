import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Atlas } from "./components/Atlas";
import { CameraLong, KineticGta, PaperLong } from "./frames";
import { GTA_LONG } from "./timeline";

export const GtaLong: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <PaperLong />
      <CameraLong>
        <Atlas />
      </CameraLong>
      <KineticGta lines={GTA_LONG} />
      <Music />
      <Narration src="voice/gta/narration.mp3" />
    </AbsoluteFill>
  );
};
