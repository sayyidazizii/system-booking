# APK Customer — JagaSport (Capacitor)

Membungkus `customer.html` + `mockup-webview/` menjadi APK Android. Hanya platform **Customer** yang ikut (Mitra & Admin tidak).

## Build lewat GitHub Actions (tanpa Android Studio)
1. Push folder `customer-app/` dan `.github/workflows/build-customer-apk.yml` ke repo.
2. Buka tab **Actions** → **Build APK Customer** → **Run workflow**.
3. Setelah selesai, unduh artifact `jagasport-customer-debug-apk` → `app-debug.apk`.

## Build lokal (Windows)
Butuh Node 22+, JDK 21, Android Studio (SDK).
```
cd customer-app
npm install
npm run sync
npm run open      # buka di Android Studio → Build > Build APK(s)
```
Setiap kali `customer.html` / `mockup-webview/` berubah, jalankan `npm run sync` lagi.

## Catatan
- appId: `com.jagasport.customer` (ubah di `capacitor.config.json` + `android/app/build.gradle` sebelum rilis).
- APK yang dihasilkan adalah **debug**. Untuk Play Store perlu keystore + `assembleRelease`.
- Font Inter dimuat dari Google Fonts (butuh internet); fallback font sistem tetap jalan offline.
