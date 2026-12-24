import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../lib";
import { Music, Narration } from "../sound";
import { Table } from "./components/Table";
import { CameraLong, KineticRaise, PaperLong } from "./frames";
import { RAISE_LONG } from "./timeline";

export const RaiseLong: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <PaperLong />
      <CameraLong>
        <Table />
      </CameraLong>
      <KineticRaise lines={RAISE_LONG} />
      <Music />
      <Narration src="voice/raise/narration.mp3" />
    </AbsoluteFill>
  );
};
