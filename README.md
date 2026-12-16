# Octopus Short

یک موشن‌گرافیک ۶۰ ثانیه‌ای عمودی (1080×1920) با Remotion درباره‌ی بازوهای اختاپوس.
1080x1920, 30fps, 60 seconds motion graphic built with Remotion.

## ویدیوی نهایی / Final video

فایل رندرشده: [`video/octopus-short.mp4`](video/octopus-short.mp4)

## اجرا / Run

```
npm install
npx remotion studio
npx remotion render OctopusShort out/octopus-short.mp4
```

## ساختار / Structure

- `src/OctopusShort.tsx` — ترکیب اصلی و صحنه‌ها
- `src/components/Octopus.tsx` — اختاپوس، بازوها و مکنده‌ها
- `src/timeline.ts` — زمان‌بندی متن‌ها و مدت ویدیو
- `.github/workflows/render.yml` — رندر خودکار و ذخیره‌ی MP4 در مخزن

## منبع علمی / Sources

Wikipedia: Octopus, Hemocyanin.