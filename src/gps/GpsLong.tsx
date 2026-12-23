import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Sky } from "./components/Sky";
import { CameraLong, KineticGps, PaperLong } from "./frames";
import { GPS_LONG } from "./timeline";

export const GpsLong: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <PaperLong />
      <CameraLong>
        <Sky />
      </CameraLong>
      <KineticGps lines={GPS_LONG} />
      <Music />
      <Narration src="voice/gps/narration.mp3" />
    </AbsoluteFill>
  );
};
