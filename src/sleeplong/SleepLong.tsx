import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { SleepStage } from "./components/SleepStage";
import { CameraLong, KineticSleep, PaperLong } from "./frames";
import { SLEEP_LONG } from "./timeline";

export const SleepLong: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <PaperLong />
      <CameraLong>
        <SleepStage />
      </CameraLong>
      <KineticSleep lines={SLEEP_LONG} />
      <Music />
      <Narration src="voice/sleeplong/narration.mp3" />
    </AbsoluteFill>
  );
};
