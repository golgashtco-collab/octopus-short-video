# Octopus Short

یک موشن‌گرافیک عمودی (1080×1920) درباره‌ی بازوهای اختاپوس، با روایت یکسره‌ی Deepgram و موزیک پس‌زمینه‌ی CC0.
1080x1920, 30fps motion graphic about an octopus, with one continuous Deepgram narration and CC0 background music.

## ویدیوی نهایی / Final video

فایل رندرشده با صدا: [`video/octopus-short.mp4`](video/octopus-short.mp4)
فریم‌های نمونه برای بررسی: `stills/frame-*.png`

## روایت نسخه‌ی ۲ / Narration v2 (optimized)

ساختار: شروع پارادوکسیکال، «You see…»، افزایش تنش، مکث، «Here's the twist»، پایان با سؤال.

| # | روایت (صدا) | متن روی صفحه |
|---|--------------|----------------|
| 01 | This animal has as many neurons as a dog. | AS MANY / NEURONS / AS A **DOG** |
| 02 | And it still has to watch its own arms. | IT HAS TO / **WATCH** ITS / OWN ARMS |
| 03 | You see, an octopus has five hundred million neurons. | **500 MILLION** / NEURONS |
| 04 | Two-thirds of them aren't in its head. | **TWO-THIRDS** / AREN'T IN / ITS HEAD |
| 05 | They're in its arms. | THEY'RE IN / ITS **ARMS** |
| 06 | Each arm tastes with its suckers. | EACH ARM / **TASTES** WITH / ITS SUCKERS |
| 07 | And it can decide on its own. | IT CAN / **DECIDE** / ON ITS OWN |
| 08 | Now the strange part. | NOW THE / **STRANGE** PART |
| 09 | Most animals have a map of their body. | MOST ANIMALS / HAVE A BODY **MAP** |
| 10 | The octopus doesn't. | THE OCTOPUS / **DOESN'T** |
| 11 | Its brain can't track its arms. | ITS BRAIN / **CAN'T** TRACK / ITS ARMS |
| 12 | So it has to watch them. | SO IT HAS TO / **WATCH** THEM |
| 13 | Cut an arm off. | **CUT** AN / ARM OFF |
| 14 | It still moves. It still reacts to touch. | IT **STILL** MOVES / IT **STILL** REACTS |
| 15 | Here's the twist. | HERE'S / THE **TWIST** |
| 16 | Learning happens in the brain. | LEARNING / HAPPENS IN / THE **BRAIN** |
| 17 | But the arms do the sensing. | THE ARMS DO / THE **SENSING** |
| 18 | And the arms do the acting. | THE ARMS DO / THE **ACTING** |
| 19 | They keep going without it. | THEY KEEP GOING / **WITHOUT** IT |
| 20 | So which part is really in charge? | WHICH PART IS / IN **CHARGE?** |

زمان‌بندی هر ضربه را اسکریپت صدا بعد از ساخت روایت از مدت واقعی گفتار حساب می‌کند و در `src/narration.json` می‌نویسد؛ ۱۲۴ کلمه، ۲۰ ضربه، سرعت طبیعی خود دیپگرام بدون هیچ تند یا کند کردن، با ۰.۱۶ ثانیه مکث بین جمله‌ها، ۱.۲ ثانیه قبل از «Here's the twist» و ۰.۹ ثانیه قبل از سؤال آخر. طول ویدیو هم از آخرین ضربه حساب می‌شود (حدود ۵۰ ثانیه، با ۴.۵ ثانیه ماندن روی سؤال آخر).

## طراحی حرکت / Motion design

- یک دوربین، بدون کات: دوربین در تمام ویدیو فقط آرام جلو می‌رود (1.00 → 1.055) و نفس می‌کشد.
- موزیک پس‌زمینه: `public/music/duru-roomscene-lofi.mp3` — لو-فای CC0 از [uncle-sheepsky/duru-cc0-bgm](https://github.com/uncle-sheepsky/duru-cc0-bgm) (مجوز CC0 1.0، بدون نیاز به اعتباردهی، متن مجوز در `public/music/LICENSE-CC0.txt`)؛ چون RMS موزیک (۰.۳۰) چند برابر صدای روایت (۰.۰۷۵) است، با ۰.۰۳۵ (حدود ۲۰ دسی‌بل زیر صدا) پخش می‌شود و صدای روایت هم ۱.۴ برابر شده؛ فید ۱.۲ ثانیه اول و ۲.۵ ثانیه آخر.
- متن روی صفحه: کلیدواژه‌های کوتاه (۳ تا ۵ کلمه)، درشت، یک کلمه با رنگ تأکیدی؛ کلمه‌ها یکی‌یکی با ۰.۰۹ ثانیه فاصله از پایین بالا می‌آیند (۰.۵۵ ثانیه، ease-out) و خروج ۰.۳ ثانیه با ease-in.
- فریم ۰ همان تصویر بندانگشتی است: تیتر قلاب از قبل نشسته و بازوها در حرکت‌اند.
- اختاپوس یک شیء ثابت در تمام ویدیو است: مکنده‌ها در خط ۰۶ می‌درخشند (طعم)، در ۰۹ یک نقشه‌ی خط‌چین دور بدن می‌آید و در ۱۰ می‌شکند، در ۱۱–۱۲ خط‌ها «می‌جوشند» (بلور روی دوفریمی) چون مغز جای بازوها را نمی‌داند، در ۱۳ یک بازو از ۵/۱۶ طولش جدا می‌شود و در ۱۴ با سرعت بیشتر و روی هر لمس تکان می‌خورد، و چشم‌ها در ۰۲ و ۱۲ به بازوها نگاه می‌کنند.
- بافت با دلیل فیزیکی: کاغذ کرم، نقطه‌های شبکه‌ای که آرام حرکت می‌کنند، دانه‌ی فیلم (هر دو فریم یک بار عوض می‌شود)، وینیت.
- یک رنگ تأکیدی (`#E14A2B`) که فقط روی کلمه‌ای می‌آید که نکته‌ی آن خط است.
- همه‌چیز تابع محض فریم است؛ نه `Math.random()` نه `Date`.

## روایت صوتی / Voice

- متن و `screen` در `src/narration.json` (منبع واحد صدا و تصویر)؛ زمان‌بندی `start`/`end` را اسکریپت صدا می‌نویسد.
- ساخت صدا با Deepgram TTS: `scripts/generate-voice.mjs` — هر خط را با سرعت طبیعی خودش (بدون atempo) می‌سازد، همه را با مکث کوتاه به هم می‌چسباند و در `public/voice/narration.mp3` یک فایل یکسره می‌ذارد؛ تک‌خطی‌ها هم در `public/voice/01.mp3` … `20.mp3` می‌مانند، و بعد `start`/`end` ضربه‌ها را از مدت واقعی هر خط بازنویسی می‌کند.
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
- `src/OctopusShort.tsx` — کاغذ، دوربین، تایپوگرافی، روایت و موزیک پس‌زمینه
- `src/components/Octopus.tsx` — اختاپوس، بازوها و مکنده‌ها
- `scripts/generate-voice.mjs` — ساخت روایت یکسره با Deepgram و بازنویسی زمان‌بندی ضربه‌ها
- `.github/workflows/render.yml` — رندر خودکار، استیل‌های بررسی و ذخیره‌ی MP4 در مخزن
- `public/fonts/` — فونت Anton (SIL OFL، متن مجوز در `OFL.txt`)
- `public/music/` — موزیک پس‌زمینه‌ی CC0 (متن مجوز در `LICENSE-CC0.txt`)
- `public/voice/` — روایت یکسره (`narration.mp3`) و تک‌خطی‌ها

## منبع علمی / Sources

Wikipedia: Octopus, Hemocyanin.
