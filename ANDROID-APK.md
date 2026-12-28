# ساخت APK نرم‌افزار تعیین گروه رنگی مواد غذایی

## نسخه آزمایشی
1. وارد تب Actions مخزن شوید.
2. گردش‌کار **Build NutritionTabel Android APK** را انتخاب کنید.
3. روی **Run workflow** بزنید.
4. پس از پایان موفق، فایل **NutritionTabel-Android-Debug** را از قسمت Artifacts دریافت کنید.

برای این نسخه نیازی به ساخت کلید اختصاصی نیست.

## نسخه Release امضاشده (اختیاری)
یک keystore بسازید و آن را در جای امن نگه دارید. سپس چهار مقدار زیر را در Settings → Secrets and variables → Actions مخزن ثبت کنید:

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

با ثبت هر چهار Secret، گردش‌کار نسخه Release امضاشده را نیز تولید می‌کند. فایل keystore و رمزهای آن را در مخزن یا گفتگو قرار ندهید.

شناسه برنامه: `com.mosayeb.nutritiontabel`
