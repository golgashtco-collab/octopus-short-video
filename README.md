# Octopus Short

یک موشن‌گرافیک ۶۰ ثانیه‌ای عمودی (1080×1920) با Remotion درباره‌ی بازوهای اختاپوس، با روایت صوتی ساخته‌شده با Deepgram.
1080x1920, 30fps, 60 seconds motion graphic built with Remotion, with a Deepgram text-to-speech narration.

## ویدیوی نهایی / Final video

فایل رندرشده با صدا: [`video/octopus-short.mp4`](video/octopus-short.mp4)

## روایت / Narration

- متن روایت و زمان‌بندی: `src/narration.json` (همان متن روی صفحه).
- ساخت صدا با Deepgram TTS: `scripts/generate-voice.mjs` — هر خط را جدا می‌سازد، اگر بلندتر از جای خودش باشد با ffmpeg کمی تندتر می‌کند و در `public/voice/01.mp3` … `12.mp3` می‌ذارد.
- در GitHub Actions این مرحله با secret به نام `DEEPGRAM_API_KEY` اجرا می‌شود. برای اجرای دستی روی کامپیوتر:

```
DEEPGRAM_API_KEY=... npm run voice
```

- مدل پیش‌فرض `aura-2-orpheus-en` است و اگر موجود نباشد `aura-2-apollo-en` و `aura-2-thalia-en` امتحان می‌شوند. برای عوض کردن: `DEEPGRAM_MODEL=aura-2-...`.

## اجرا / Run

```
npm install
npm run voice
npx remotion studio
npx remotion render OctopusShort out/octopus-short.mp4
```

## ساختار / Structure

- `src/narration.json` — متن و زمان‌بندی روایت
- `src/OctopusShort.tsx` — ترکیب اصلی، صحنه‌ها و پخش صدا
- `src/components/Octopus.tsx` — اختاپوس، بازوها و مکنده‌ها
- `src/timeline.ts` — زمان‌بندی متن‌ها و مدت ویدیو
- `scripts/generate-voice.mjs` — ساخت صدا با Deepgram
- `.github/workflows/render.yml` — رندر خودکار و ذخیره‌ی MP4 در مخزن

## منبع علمی / Sources

Wikipedia: Octopus, Hemocyanin.
