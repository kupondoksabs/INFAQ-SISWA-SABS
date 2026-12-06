# SABS Infaq – aplikasi Android

Dua cara pasang. Keduanya memuat web app Apps Script yang sudah ada.

## Persiapan (sekali)
1. Apps Script: Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Salin URL berakhiran `/exec`.
2. Ganti `GANTI_DENGAN_ID_DEPLOYMENT` di `index.html` dan `capacitor.config.json` dengan URL itu.
3. Push semua file ini ke repo GitHub.

## Cara A: PWA (tanpa build, paling cepat)
1. Repo > Settings > Pages > Source: Deploy from a branch > `main` / `(root)`.
2. Buka `https://USERNAME.github.io/NAMA-REPO/` di Chrome Android.
3. Menu titik tiga > Instal aplikasi / Tambahkan ke layar utama.

## Cara B: file APK
1. Repo > Actions > Build APK > Run workflow.
2. Setelah selesai, unduh artifact `SABS-Infaq-apk`, ekstrak, kirim `app-debug.apk` ke HP, lalu instal (izinkan sumber tak dikenal).
3. Atau beri tag `v1.0.0` agar APK muncul di halaman Releases.

## Catatan
- Setiap update Code.gs/index.html cukup Deploy versi baru di Apps Script; aplikasi otomatis memakai versi terbaru, tidak perlu build ulang (selama URL /exec sama, gunakan Manage deployments > Edit > New version).
- APK debug cukup untuk pemakaian internal. Untuk Play Store perlu build release bertanda tangan.
