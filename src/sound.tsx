import React from "react";
import { Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * The house sound, set once here and reused by every video.
 *
 * Measured on the octopus short: the Deepgram voice sits at 0.075 RMS and the
 * CC0 lo-fi bed at 0.30 RMS. Lifting the voice to 1.4 and mixing the bed at
 * 0.02 puts the music about 25 dB under the voice: heard, never in the way.
 */
export const VOICE_LEVEL = 1.4;
export const MUSIC_LEVEL = 0.02;
export const MUSIC_FILE = "music/duru-roomscene-lofi.mp3";
export const MUSIC_FADE_IN = 1.2;
export const MUSIC_FADE_OUT = 2.5;

/** One continuous voice track, joined by scripts/generate-voice.mjs. */
export const Narration: React.FC<{ src?: string }> = ({
  src = "voice/narration.mp3",
}) => <Audio src={staticFile(src)} volume={VOICE_LEVEL} />;

/** CC0 lo-fi bed under the voice, faded in at the top and out at the tail. */
export const Music: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = durationInFrames / fps;
  const volume = (f: number) => {
    const t = f / fps;
    const fadeIn = Math.min(1, t / MUSIC_FADE_IN);
    const fadeOut = Math.min(1, Math.max(0, (total - t) / MUSIC_FADE_OUT));
    return MUSIC_LEVEL * fadeIn * fadeOut;
  };
  return <Audio src={staticFile(MUSIC_FILE)} volume={volume} loop />;
};
