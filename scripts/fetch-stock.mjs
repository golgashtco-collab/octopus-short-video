// Fetches stock photos and video clips for one episode from Pixabay and
// Pexels, and records where each file came from. Keys come from the
// environment, never from the repository.
// Usage: node scripts/fetch-stock.mjs <episode> <image|video> <query> [count]
import fs from "node:fs";
import path from "node:path";

const [episode, kind, query, countArg] = process.argv.slice(2);
const count = Math.min(Math.max(Number(countArg) || 3, 3), 8);
const PIXABAY = process.env.PIXABAY_API_KEY;
const PEXELS = process.env.PEXELS_API_KEY;

if (!episode || !kind || !query) {
  console.error(
    "Usage: node scripts/fetch-stock.mjs <episode> <image|video> <query> [count]",
  );
  process.exit(1);
}

const outDir = path.join(process.cwd(), "public", "stock", episode);
fs.mkdirSync(outDir, { recursive: true });
const creditsPath = path.join(outDir, "credits.json");
const credits = fs.existsSync(creditsPath)
  ? JSON.parse(fs.readFileSync(creditsPath, "utf8"))
  : {};

const save = async (url, name) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`);
  }
  const file = path.join(outDir, name);
  fs.writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  return path.relative(process.cwd(), file);
};

const queries = query.split("|").map((q) => q.trim()).filter(Boolean);
let fileIndex = fs.existsSync(outDir)
  ? fs.readdirSync(outDir).length
  : 0;

const pixabay = async () => {
  if (!PIXABAY) {
    console.warn("PIXABAY_API_KEY is not set, skipping Pixabay.");
    return;
  }
  for (const q of queries) {
    const base =
      kind === "video"
        ? "https://pixabay.com/api/videos/"
        : "https://pixabay.com/api/";
    const url = `${base}?key=${PIXABAY}&q=${encodeURIComponent(q)}&per_page=${count}`;
    const data = await (await fetch(url)).json();
    for (const hit of (data.hits ?? []).slice(0, count)) {
      const source =
        kind === "video"
          ? hit.videos?.medium?.url || hit.videos?.small?.url
          : hit.largeImageURL || hit.webformatURL;
      if (!source) {
        continue;
      }
      const ext = kind === "video" ? "mp4" : "jpg";
      fileIndex += 1;
      const name = `${kind}-${fileIndex}.${ext}`;
      const file = await save(source, name);
      credits[name] = { source: "Pixabay", page: hit.pageURL, query: q };
      console.log(file);
    }
  }
};

const pexels = async () => {
  if (!PEXELS) {
    console.warn("PEXELS_API_KEY is not set, skipping Pexels.");
    return;
  }
  for (const q of queries) {
    const url =
      kind === "video"
        ? `https://api.pexels.com/videos/search?query=${encodeURIComponent(q)}&per_page=${count}`
        : `https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=${count}`;
    const response = await fetch(url, { headers: { Authorization: PEXELS } });
    const data = await response.json();
    for (const hit of (data.photos ?? data.videos ?? []).slice(0, count)) {
      const source =
        hit.src?.large2x ||
        hit.src?.large ||
        hit.video_files?.find((f) => f.quality === "hd")?.link ||
        hit.video_files?.[0]?.link;
      if (!source) {
        continue;
      }
      const ext = kind === "video" ? "mp4" : "jpg";
      fileIndex += 1;
      const name = `${kind}-${fileIndex}.${ext}`;
      const file = await save(source, name);
      credits[name] = { source: "Pexels", page: hit.url, query: q };
      console.log(file);
    }
  }
};

await pixabay();
await pexels();
fs.writeFileSync(creditsPath, `${JSON.stringify(credits, null, 2)}\n`);
