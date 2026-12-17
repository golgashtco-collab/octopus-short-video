import React from "react";
import { Composition } from "remotion";
import { HeartsShort } from "./hearts/HeartsShort";
import { HEARTS_FRAMES } from "./hearts/timeline";
import { OctopusShort } from "./OctopusShort";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OctopusShort"
        component={OctopusShort}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OctopusHearts"
        component={HeartsShort}
        durationInFrames={HEARTS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
