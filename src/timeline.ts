export const FPS = 30;
export const DURATION_SECONDS = 60;
export const DURATION_IN_FRAMES = FPS * DURATION_SECONDS;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export type TextTrack = readonly (readonly [number, number, string])[];

export const HOOK: TextTrack = [
  [0, 3.2, "This animal is one of the most intelligent invertebrates on Earth."],
  [3.3, 5.9, "And it still has to look at its own arms."],
];

export const CAPTIONS: TextTrack = [
  [6, 9, "You see, an octopus has over 500 million neurons."],
  [9, 13.5, "Roughly as many as a dog."],
  [13.5, 18.5, "But two-thirds of them aren't in its head. They're in its arms."],
  [
    18.5,
    25,
    "Each arm can taste what it touches through its suckers, and it makes some decisions on its own.",
  ],
  [25, 30, "Now the strange part. Most animals carry an internal map of their body."],
  [
    30,
    35,
    "The octopus doesn't. Its brain can't track where each arm is, so it has to watch them.",
  ],
  [35, 41, "If an arm gets cut off, it can still move and respond to touch."],
  [46, 52, "Here's the twist. Learning happens in the brain."],
  [52, 58, "But the arms do much of the sensing and acting, and keep going without it."],
  [58, 60, "So which part is really in charge?"],
];

export const TAGS: TextTrack = [
  [25, 34, "NO INTERNAL MAP"],
  [34, 41, "ARMS KEEP MOVING"],
  [46, 52, "BRAIN VS ARMS"],
];