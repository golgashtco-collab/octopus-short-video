import fs from "node:fs";

/**
 * Prints the frame numbers of the chosen beats, so CI can render review stills
 * without re-typing the timing arithmetic for every episode.
 *
 *   node scripts/still-frames.mjs src/onion/narration.json 01,11,20
 */
const [, , file, beatsArg] = process.argv;
if (!file || !beatsArg) {
  console.error("Usage: node scripts/still-frames.mjs <narration.json> 01,11,20");
  process.exit(1);
}
const narration = JSON.parse(fs.readFileSync(file, "utf8"));
const cap = file.includes("/long/") ? 2.6 : 1.2;
const frames = beatsArg.split(",").map((id) => {
  const line = narration.find((l) => l.id === id);
  if (!line) {
    throw new Error(`Unknown beat ${id} in ${file}`);
  }
  return Math.round(
    (line.start + Math.min(cap, (line.end - line.start) * 0.6)) * 30,
  );
});
console.log(frames.join(" "));
