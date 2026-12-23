import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Ledger } from "./components/Ledger";
import { CameraLong, KineticTruck, PaperLong } from "./frames";
import { TRUCK_LONG } from "./timeline";

export const TruckLong: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <PaperLong />
      <CameraLong>
        <Ledger />
      </CameraLong>
      <KineticTruck lines={TRUCK_LONG} />
      <Music />
      <Narration src="voice/truck/narration.mp3" />
    </AbsoluteFill>
  );
};
