// Generates the narration audio with Deepgram Text-to-Speech (aura) for every
// line in src/narration.json and fits each clip into its caption slot.
// Needs DEEPGRAM_API_KEY, ffmpeg and ffprobe.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const apiKey = process.env.DEEPGRAM_API_KEY;
if (!apiKey) {
  console.error("DEEPGRAM_API_KEY is not set.");
  process.exit(1);
}

const models = [
  process.env.DEEPGRAM_MODEL,
  "aura-2-orpheus-en",
  "aura-2-apollo-en",
  "aura-2-thalia-en",
].filter(Boolean);

const root = process.cwd();
const lines = JSON.parse(
  fs.readFileSync(path.join(root, "src/narration.json"), "utf8"),
);
const outDir = path.join(root, "public/voice");
fs.mkdirSync(outDir, { recursive: true });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Deepgram sometimes answers 500 on one clip; retry those, fail fast on bad input.
const speak = async (model, text) => {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await fetch(
        `https://api.deepgram.com/v1/speak?model=${encodeURIComponent(model)}&encoding=mp3`,
        {
          method: "POST",
          headers: {
            Authorization: `Token ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text }),
        },
      );
      if (response.ok) {
        return Buffer.from(await response.arrayBuffer());
      }
      const error = new Error(`${model}: ${response.status} ${await response.text()}`);
      error.status = response.status;
      if (response.status < 500 && response.status !== 429) {
        throw error;
      }
      lastError = error;
    } catch (error) {
      if (error.status && error.status < 500 && error.status !== 429) {
        throw error;
      }
      lastError = error;
    }
    console.warn(`Retrying ${model} after: ${lastError.message}`);
    await sleep(2000 * attempt);
  }
  throw lastError;
};

let model;
const synthesize = async (text) => {
  if (model) {
    return speak(model, text);
  }
  let lastError;
  for (const candidate of models) {
    try {
      const audio = await speak(candidate, text);
      model = candidate;
      console.log(`Using Deepgram model: ${candidate}`);
      return audio;
    } catch (error) {
      lastError = error;
      if (error.status === 400 || error.status === 404 || error.status === 422) {
        console.warn(error.message);
        continue;
      }
      throw error;
    }
  }
  throw lastError;
};

const durationOf = (file) =>
  parseFloat(
    execFileSync(
      "ffprobe",
      [
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=nw=1:nk=1",
        file,
      ],
      { encoding: "utf8" },
    ).trim(),
  );

for (const line of lines) {
  const target = path.join(outDir, `${line.id}.mp3`);
  const raw = path.join(outDir, `${line.id}.raw.mp3`);
  const slot = Math.max(0.5, line.end - line.start - 0.12);

  fs.writeFileSync(raw, await synthesize(line.text));
  const length = durationOf(raw);
  // Aura speaks faster than the caption slot, so ease those clips down to fill it.
  // Never below 0.62x: two beats keep a short deliberate pause instead.
  const tempo = Math.min(Math.max(length / slot, 0.62), 1.9);

  if (Math.abs(tempo - 1) > 0.01) {
    execFileSync("ffmpeg", [
      "-y",
      "-loglevel",
      "error",
      "-i",
      raw,
      "-filter:a",
      `atempo=${tempo.toFixed(3)}`,
      "-codec:a",
      "libmp3lame",
      "-b:a",
      "128k",
      target,
    ]);
  } else {
    fs.copyFileSync(raw, target);
  }
  fs.rmSync(raw, { force: true });
  console.log(
    `public/voice/${line.id}.mp3  ${length.toFixed(2)}s fills ${slot.toFixed(2)}s  (tempo x${tempo.toFixed(2)})`,
  );
}
