# Octopus Short

یک موشن‌گرافیک ۶۰ ثانیه‌ای عمودی (1080×1920) درباره‌ی بازوهای اختاپوس، با روایت صوتی Deepgram.
1080x1920, 30fps, 60 seconds motion graphic about an octopus, with a Deepgram narration.

## ویدیوی نهایی / Final video

فایل رندرشده با صدا: [`video/octopus-short.mp4`](video/octopus-short.mp4)
فریم‌های نمونه برای بررسی: `stills/frame-*.png`

## روایت نسخه‌ی ۲ / Narration v2 (optimized)

ساختار: شروع پارادوکسیکال، «You see…»، افزایش تنش، مکث، «Here's the twist»، پایان با سؤال.

| # | زمان | روایت (صدا) | متن روی صفحه |
|---|------|--------------|----------------|
| 01 | 0.00–4.01 | This animal has as many neurons as a dog. | AS MANY / NEURONS / AS A **DOG** |
| 02 | 4.01–8.95 | And it still has to watch its own arms. | IT HAS TO / **WATCH** ITS / OWN ARMS |
| 03 | 8.95–13.39 | You see, an octopus has five hundred million neurons. | **500 MILLION** / NEURONS |
| 04 | 13.39–16.55 | Two-thirds of them aren't in its head. | **TWO-THIRDS** / AREN'T IN / ITS HEAD |
| 05 | 16.55–18.43 | They're in its arms. | THEY'RE IN / ITS **ARMS** |
| 06 | 18.43–21.16 | Each arm tastes with its suckers. | EACH ARM / **TASTES** WITH / ITS SUCKERS |
| 07 | 21.16–24.32 | And it can decide on its own. | IT CAN / **DECIDE** / ON ITS OWN |
| 08 | 24.32–26.20 | Now the strange part. | NOW THE / **STRANGE** PART |
| 09 | 26.20–29.78 | Most animals have a map of their body. | MOST ANIMALS / HAVE A BODY **MAP** |
| 10 | 29.78–31.24 | The octopus doesn't. | THE OCTOPUS / **DOESN'T** |
| 11 | 31.24–33.97 | Its brain can't track its arms. | ITS BRAIN / **CAN'T** TRACK / ITS ARMS |
| 12 | 33.97–36.70 | So it has to watch them. | SO IT HAS TO / **WATCH** THEM |
| 13 | 36.70–38.58 | Cut an arm off. | **CUT** AN / ARM OFF |
| 14 | 38.58–44.36 | It still moves. It still reacts to touch. | IT **STILL** MOVES / IT **STILL** REACTS |
| 15 | 44.36–45.82 | Here's the twist. | HERE'S / THE **TWIST** |
| 16 | 45.82–48.13 | Learning happens in the brain. | LEARNING / HAPPENS IN / THE **BRAIN** |
| 17 | 48.13–50.86 | But the arms do the sensing. | THE ARMS DO / THE **SENSING** |
| 18 | 50.86–53.59 | And the arms do the acting. | THE ARMS DO / THE **ACTING** |
| 19 | 53.59–55.90 | They keep going without it. | THEY KEEP GOING / **WITHOUT** IT |
| 20 | 55.90–60.00 | So which part is really in charge? | WHICH PART IS / IN **CHARGE?** |

جمله‌ها کوتاه‌تر و تعداد کلماتشان با سرعت طبیعی روایت (حدود ۱۴۰ کلمه در دقیقه) تنظیم شده؛ به همین دلیل دیگر لازم نیست صدای هیچ خطی تند شود. ۱۲۴ کلمه، ۲۰ ضربه، با مکث بعد از قلاب و مکث ۲ ثانیه‌ای قبل از چرخش.

## طراحی حرکت / Motion design

- یک دوربین، بدون کات: دوربین در تمام ۶۰ ثانیه فقط آرام جلو می‌رود (1.00 → 1.055) و نفس می‌کشد.
- متن روی صفحه: کلیدواژه‌های کوتاه (۳ تا ۵ کلمه)، درشت، یک کلمه با رنگ تأکیدی؛ کلمه‌ها یکی‌یکی با ۰.۰۹ ثانیه فاصله از پایین بالا می‌آیند (۰.۵۵ ثانیه، ease-out) و خروج ۰.۳ ثانیه با ease-in.
- فریم ۰ همان تصویر بندانگشتی است: تیتر قلاب از قبل نشسته و بازوها در حرکت‌اند.
- اختاپوس یک شیء ثابت در تمام ویدیو است: مکنده‌ها در خط ۰۶ می‌درخشند (طعم)، در ۰۹ یک نقشه‌ی خط‌چین دور بدن می‌آید و در ۱۰ می‌شکند، در ۱۱–۱۲ خط‌ها «می‌جوشند» (بلور روی دوفریمی) چون مغز جای بازوها را نمی‌داند، در ۱۳ یک بازو از ۵/۱۶ طولش جدا می‌شود و در ۱۴ با سرعت بیشتر و روی هر لمس تکان می‌خورد، و چشم‌ها در ۰۲ و ۱۲ به بازوها نگاه می‌کنند.
- بافت با دلیل فیزیکی: کاغذ کرم، نقطه‌های شبکه‌ای که آرام حرکت می‌کنند، دانه‌ی فیلم (هر دو فریم یک بار عوض می‌شود)، وینیت.
- یک رنگ تأکیدی (`#E14A2B`) که فقط روی کلمه‌ای می‌آید که نکته‌ی آن خط است.
- همه‌چیز تابع محض فریم است؛ نه `Math.random()` نه `Date`.

## روایت صوتی / Voice

- متن و زمان‌بندی: `src/narration.json` (منبع واحد صدا و تصویر).
- ساخت صدا با Deepgram TTS: `scripts/generate-voice.mjs` — هر خط را جدا می‌سازد، اگر بلندتر از جای خودش باشد با ffmpeg کمی تندتر می‌کند و در `public/voice/01.mp3` … `20.mp3` می‌ذارد.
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

- `src/narration.json` — روایت (صدا)، متن روی صفحه و زمان‌بندی هر ضربه
- `src/timeline.ts` — خواندن ضربه‌ها (`beat("06")`)، مدت و اندازه
- `src/lib.ts` — رنگ‌ها، منحنی‌های easing، `prog()`، `rand()`
- `src/fonts.ts` — بارگذاری فونت Anton با `FontFace` و `delayRender`
- `src/OctopusShort.tsx` — کاغذ، دوربین، تایپوگرافی و پخش صدا
- `src/components/Octopus.tsx` — اختاپوس، بازوها و مکنده‌ها
- `scripts/generate-voice.mjs` — ساخت صدا با Deepgram
- `.github/workflows/render.yml` — رندر خودکار، استیل‌های بررسی و ذخیره‌ی MP4 در مخزن
- `public/fonts/` — فونت Anton (SIL OFL، متن مجوز در `OFL.txt`)

## منبع علمی / Sources

Wikipedia: Octopus, Hemocyanin.
