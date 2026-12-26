// Generates one image from a text prompt and saves it to disk. It uses the
// first provider whose credentials are present: the Cloudflare worker from
// saurav-z/free-image-generation-api (FREE_IMAGE_API_URL + FREE_IMAGE_API_KEY),
// then Gemini (GEMINI_API_KEY), then OpenAI (OPENAI_API_KEY).
// Usage: node scripts/generate-image.mjs <out-file> "<prompt>"
import fs from "node:fs";
import path from "node:path";

const [outArg, prompt] = process.argv.slice(2);
if (!outArg || !prompt) {
  console.error('Usage: node scripts/generate-image.mjs <out-file> "<prompt>"');
  process.exit(1);
}

const worker = async () => {
  const url = process.env.FREE_IMAGE_API_URL;
  const key = process.env.FREE_IMAGE_API_KEY;
  if (!url) {
    return null;
  }
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(key ? { Authorization: `Bearer ${key}` } : {}),
    },
    body: JSON.stringify({ prompt }),
  });
  if (!response.ok) {
    throw new Error(`worker: ${response.status} ${await response.text()}`);
  }
  return Buffer.from(await response.arrayBuffer());
};

const gemini = async () => {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return null;
  }
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    },
  );
  if (!response.ok) {
    throw new Error(`gemini: ${response.status} ${await response.text()}`);
  }
  const data = await response.json();
  const part = data?.candidates?.[0]?.content?.parts?.find(
    (p) => p.inlineData?.data,
  );
  if (!part) {
    throw new Error("gemini: no image in the answer");
  }
  return Buffer.from(part.inlineData.data, "base64");
};

const openai = async () => {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    return null;
  }
  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({ model: "gpt-image-1", prompt, size: "1024x1024" }),
  });
  if (!response.ok) {
    throw new Error(`openai: ${response.status} ${await response.text()}`);
  }
  const data = await response.json();
  const b64 = data?.data?.[0]?.b64_json;
  if (!b64) {
    throw new Error("openai: no image in the answer");
  }
  return Buffer.from(b64, "base64");
};

let bytes = null;
let used = "none";
for (const [name, fn] of [
  ["worker", worker],
  ["gemini", gemini],
  ["openai", openai],
]) {
  try {
    bytes = await fn();
  } catch (error) {
    console.warn(String(error));
    bytes = null;
  }
  if (bytes) {
    used = name;
    break;
  }
}

if (!bytes) {
  console.log("No image provider is configured.");
  process.exit(0);
}

const out = path.join(process.cwd(), outArg);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, bytes);
console.log(`${path.relative(process.cwd(), out)}  (${used}, ${bytes.length} bytes)`);
