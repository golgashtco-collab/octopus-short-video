import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Flow } from "./components/Flow";
import { CameraLong, KineticCash, PaperLong } from "./frames";
import { CASH_LONG } from "./timeline";

export const CashLong: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <PaperLong />
      <CameraLong>
        <Flow />
      </CameraLong>
      <KineticCash lines={CASH_LONG} />
      <Music />
      <Narration src="voice/cash/narration.mp3" />
    </AbsoluteFill>
  );
};
