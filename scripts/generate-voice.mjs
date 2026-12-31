// Generates the narration audio with Deepgram Text-to-Speech (aura) for every
// line of one video, joins the lines into one continuous track and retimes the
// beats to the voice that was actually spoken. Clips already in the manifest
// with the same text are reused, so a run only speaks what changed.
// Usage: node scripts/generate-voice.mjs [octopus|hearts]   (default octopus)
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

const videos = {
  octopus: {
    narration: "src/narration.json",
    voice: "public/voice",
    pauseBefore: { "15": 1.0, "20": 0.8 },
  },
  hearts: {
    narration: "src/hearts/narration.json",
    voice: "public/voice/hearts",
    pauseBefore: { "15": 1.0, "20": 0.8 },
  },
  stomach: {
    narration: "src/stomach/narration.json",
    voice: "public/voice/stomach",
    pauseBefore: { "12": 1.0, "20": 0.8 },
  },
  ice: {
    narration: "src/ice/narration.json",
    voice: "public/voice/ice",
    pauseBefore: { "12": 1.0, "20": 0.8 },
  },
  wrinkle: {
    narration: "src/wrinkle/narration.json",
    voice: "public/voice/wrinkle",
    pauseBefore: { "11": 1.0, "20": 0.8 },
  },
  long: {
    narration: "src/long/narration.json",
    voice: "public/voice/long",
    pauseBefore: { "09": 0.8, "17": 0.8, "25": 1.2, "33": 0.8, "41": 0.8, "48": 0.8 },
  },
  popcorn: {
    narration: "src/popcorn/narration.json",
    voice: "public/voice/popcorn",
    pauseBefore: { "08": 0.5, "11": 1.0, "20": 0.8 },
  },
  onion: {
    narration: "src/onion/narration.json",
    voice: "public/voice/onion",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  bread: {
    narration: "src/bread/narration.json",
    voice: "public/voice/bread",
    pauseBefore: { "07": 0.5, "11": 1.0, "20": 0.8 },
  },
  metal: {
    narration: "src/metal/narration.json",
    voice: "public/voice/metal",
    pauseBefore: { "07": 0.5, "11": 1.0, "20": 0.8 },
  },
  autumn: {
    narration: "src/autumn/narration.json",
    voice: "public/voice/autumn",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  sunset: {
    narration: "src/sunset/narration.json",
    voice: "public/voice/sunset",
    pauseBefore: { "07": 0.5, "10": 1.0, "20": 0.8 },
  },
  sleeplong: {
    narration: "src/sleeplong/narration.json",
    voice: "public/voice/sleeplong",
    pauseBefore: {
      "15": 2.5, "29": 2.5, "43": 2.5, "57": 2.5, "71": 2.5, "85": 2.5,
      "99": 2.5, "113": 2.5, "127": 2.5, "141": 2.5, "155": 2.5,
    },
  },
  freeze: {
    narration: "src/freeze/narration.json",
    voice: "public/voice/freeze",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  gta: {
    narration: "src/gta/narration.json",
    voice: "public/voice/gta",
    pauseBefore: {
      "15": 2.5, "29": 2.5, "43": 2.5, "57": 2.5, "71": 2.5, "85": 2.5,
      "99": 2.5, "113": 2.5, "127": 2.5, "141": 2.5, "155": 2.5,
    },
  },
  hiccup: {
    narration: "src/hiccup/narration.json",
    voice: "public/voice/hiccup",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  gps: {
    narration: "src/gps/narration.json",
    voice: "public/voice/gps",
    pauseBefore: {
      "15": 2.5, "29": 2.5, "43": 2.5, "57": 2.5, "71": 2.5, "85": 2.5,
      "99": 2.5, "113": 2.5, "127": 2.5, "141": 2.5, "155": 2.5,
    },
  },
  truck: {
    narration: "src/truck/narration.json",
    voice: "public/voice/truck",
    pauseBefore: {
      "15": 2.5, "29": 2.5, "43": 2.5, "57": 2.5, "71": 2.5, "85": 2.5,
      "99": 2.5, "113": 2.5, "127": 2.5, "141": 2.5, "155": 2.5,
    },
  },
  raise: {
    narration: "src/raise/narration.json",
    voice: "public/voice/raise",
    pauseBefore: {
      "15": 2.5, "29": 2.5, "43": 2.5, "57": 2.5, "71": 2.5, "85": 2.5,
      "99": 2.5, "113": 2.5, "127": 2.5, "141": 2.5, "155": 2.5,
    },
  },
  margin: {
    narration: "src/margin/narration.json",
    voice: "public/voice/margin",
    pauseBefore: {
      "15": 2.5, "29": 2.5, "43": 2.5, "57": 2.5, "71": 2.5, "85": 2.5,
      "99": 2.5, "113": 2.5, "127": 2.5, "141": 2.5, "155": 2.5,
    },
  },
  cash: {
    narration: "src/cash/narration.json",
    voice: "public/voice/cash",
    pauseBefore: {
      "15": 2.5, "29": 2.5, "43": 2.5, "57": 2.5, "71": 2.5, "85": 2.5,
      "99": 2.5, "113": 2.5, "127": 2.5, "141": 2.5, "155": 2.5,
    },
  },
  decoy: {
    narration: "src/decoy/narration.json",
    voice: "public/voice/decoy",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  nine: {
    narration: "src/nine/narration.json",
    voice: "public/voice/nine",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  spot: {
    narration: "src/spot/narration.json",
    voice: "public/voice/spot",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  three: {
    narration: "src/three/narration.json",
    voice: "public/voice/three",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  impostor: {
    narration: "src/impostor/narration.json",
    voice: "public/voice/impostor",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  bias: {
    narration: "src/bias/narration.json",
    voice: "public/voice/bias",
    pauseBefore: {
      "15": 2.5, "29": 2.5, "43": 2.5, "57": 2.5, "71": 2.5, "85": 2.5,
      "99": 2.5, "113": 2.5, "127": 2.5, "141": 2.5, "155": 2.5,
    },
  },
  card: {
    narration: "src/card/narration.json",
    voice: "public/voice/card",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  phone: {
    narration: "src/phone/narration.json",
    voice: "public/voice/phone",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  shiver: {
    narration: "src/shiver/narration.json",
    voice: "public/voice/shiver",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  yawn: {
    narration: "src/yawn/narration.json",
    voice: "public/voice/yawn",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
  ear: {
    narration: "src/ear/narration.json",
    voice: "public/voice/ear",
    pauseBefore: { "06": 0.5, "10": 1.0, "20": 0.8 },
  },
};
const video = process.argv[2] ?? "octopus";
const config = videos[video];
if (!config) {
  console.error(
    `Unknown video "${video}". Use one of: ${Object.keys(videos).join(", ")}`,
  );
  process.exit(1);
}

const root = process.cwd();
const narrationPath = path.join(root, config.narration);
const outDir = path.join(root, config.voice);
fs.mkdirSync(outDir, { recursive: true });
const lines = JSON.parse(fs.readFileSync(narrationPath, "utf8"));

// What was spoken last time: a clip is reused while its text is unchanged.
const manifestPath = path.join(outDir, "manifest.json");
const manifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : { lines: {} };
manifest.lines ??= {};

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

// The voice is one continuous read: a short breath between sentences, a longer
// one where the story turns.
const GAP = 0.12;
const PAUSE_BEFORE = config.pauseBefore ?? {};

// Deepgram pads every clip with silence at both ends; strip it so the lines join
// into one read instead of a row of islands.
const TRIM = [
  "silenceremove=start_periods=1:start_duration=0:start_threshold=-40dB:detection=peak:start_silence=0.02",
  "areverse",
  "silenceremove=start_periods=1:start_duration=0:start_threshold=-40dB:detection=peak:start_silence=0.05",
  "areverse",
].join(",");

let cursor = 0;
let changed = false;
for (const line of lines) {
  const target = path.join(outDir, `${line.id}.mp3`);
  const raw = path.join(outDir, `${line.id}.raw.mp3`);
  const cached = manifest.lines[line.id];

  if (!cached || cached.text !== line.text || !fs.existsSync(target)) {
    fs.writeFileSync(raw, await synthesize(line.text));
    execFileSync("ffmpeg", [
      "-y",
      "-loglevel",
      "error",
      "-i",
      raw,
      "-filter:a",
      TRIM,
      "-codec:a",
      "libmp3lame",
      "-b:a",
      "128k",
      target,
    ]);
    fs.rmSync(raw, { force: true });
    manifest.lines[line.id] = { text: line.text, model };
    changed = true;
    console.log(`${path.relative(root, target)}  spoken (${model})`);
  }
  const spoken = durationOf(target);

  if (line.id !== lines[0].id) {
    cursor += PAUSE_BEFORE[line.id] ?? GAP;
  }
  line.start = Number(cursor.toFixed(2));
  line.end = Number((cursor + spoken).toFixed(2));
  cursor = line.end;
}

const narrationJson = `${JSON.stringify(
  lines.map(({ id, start, end, text, screen }) => ({
    id,
    start,
    end,
    text,
    screen,
  })),
  null,
  2,
)}\n`;
if (fs.readFileSync(narrationPath, "utf8") !== narrationJson) {
  fs.writeFileSync(narrationPath, narrationJson);
  changed = true;
}

const narrationMp3 = path.join(outDir, "narration.mp3");
if (changed || !fs.existsSync(narrationMp3)) {
  // Join every line into the single narration track the video plays.
  const delays = lines
    .map((line, k) => {
      const ms = Math.round(line.start * 1000);
      return ms > 0
        ? `[${k}:a]adelay=delays=${ms}:all=1[a${k}]`
        : `[${k}:a]anull[a${k}]`;
    })
    .join(";");
  const mix = `${lines.map((_, k) => `[a${k}]`).join("")}amix=inputs=${lines.length}:normalize=0:dropout_transition=0[out]`;
  execFileSync("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    ...lines.flatMap((line) => ["-i", path.join(outDir, `${line.id}.mp3`)]),
    "-filter_complex",
    `${delays};${mix}`,
    "-map",
    "[out]",
    "-codec:a",
    "libmp3lame",
    "-b:a",
    "192k",
    narrationMp3,
  ]);
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`${path.relative(root, narrationMp3)}  ${cursor.toFixed(2)}s  (joined)`);
} else {
  console.log(`${path.relative(root, narrationMp3)}  ${cursor.toFixed(2)}s  (unchanged)`);
}
