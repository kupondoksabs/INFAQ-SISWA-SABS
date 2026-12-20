# SABS Infaq (PWA + pembungkus Android)

Aplikasi Infaq & Pembelaan Siswa SABS. Antarmuka dan logika berjalan di **Google Apps Script** (data di Google Sheets). Repositori ini hanya berisi **pembungkus**: halaman PWA statis (GitHub Pages) yang menampilkan Web App tersebut, dan konfigurasi Capacitor untuk membuat APK.

## Struktur

| Berkas | Fungsi |
|---|---|
| `index.html` | Halaman pembungkus: memuat Web App di iframe, menangani status offline |
| `sw.js` | Service worker: cache berkas pembungkus (stale-while-revalidate) |
| `manifest.webmanifest` | Metadata instalasi PWA |
| `icons/` | Ikon PWA (saat ini **sementara**, lihat bawah) |
| `cek.html` | Halaman diagnostik syarat instal PWA |
| `DESIGN.md` | Sistem desain (warna, tipografi, komponen) yang diikuti semua halaman di repo ini |
| `capacitor.config.json`, `package.json`, `www/` | Pembungkus Android (Capacitor 6) |
| `tools/make-icons.py` | Membuat semua ukuran ikon dari satu logo |
| `SARAN-SERVER.md` | Saran perubahan sisi server (Apps Script) |
| `legacy-sirsa/` | Sisa proyek SIRSA (tidak dipakai SABS Infaq), disimpan untuk arsip |

## Menerbitkan di GitHub Pages

1. Unggah seluruh isi folder ini ke repositori GitHub.
2. Settings > Pages > Source: *Deploy from a branch* > `main` / `(root)` > Save.
3. Buka `https://NAMA.github.io/REPO/` di Chrome HP > menu ⋮ > **Instal aplikasi**.
   iPhone: Safari > Bagikan > **Tambah ke Layar Utama**.
4. Untuk memeriksa syarat instal, buka `.../cek.html`.

## Mengganti URL Web App

Alamat Web App ada di **dua** tempat; ubah keduanya bersamaan:
- `index.html` (variabel `URL_APP`)
- `capacitor.config.json` (`server.url`)

## Desain

`DESIGN.md` diterapkan pada semua tampilan yang ada di repositori ini: layar offline dan bilah peringatan di `index.html`, seluruh `cek.html`, ikon, serta `theme_color`/`background_color`. Antarmuka aplikasi sebenarnya ada di Apps Script (`Index.html`) dan belum mengikuti `DESIGN.md`.

Catatan penerapan:
- `DESIGN.md` hanya mendefinisikan palet terang. Nilai mode gelap (`#0A0A0A`, `#141414`, `#27272A`, dst.) adalah turunan dan terdapat di blok `prefers-color-scheme: dark`.
- Aturan "maksimal dua ketebalan font per layar" dipenuhi dengan 400 dan 700 saja (judul, tombol, chip, dan overline memakai 700).
- Font web (General Sans, DM Sans, JetBrains Mono) hanya dimuat di `cek.html`. `index.html` memakai font sistem sebagai cadangan agar tidak ada permintaan tambahan.

## Mengganti ikon

Ikon di `icons/` adalah huruf "S" sementara. Ganti dengan logo sekolah:

```bash
pip install pillow
python3 tools/make-icons.py logo.png   # PNG persegi, minimal 512 px
```

Setelah itu naikkan `VERSION` di `sw.js` (mis. `sabs-infaq-v3`) agar ikon baru masuk cache.

## Membuat APK (Capacitor)

```bash
npm install
npm run cap:add:android   # sekali saja
npm run cap:sync
npm run cap:open          # buka Android Studio, lalu Build > Build APK
```

`www/` hanya cadangan; aplikasi memuat `server.url` langsung.

## Memperbarui

- Ubah tampilan/logika aplikasi: edit di Apps Script, lalu *Deploy > Manage deployments > Edit > New version*. Tidak perlu mengubah repositori ini.
- Ubah pembungkus (`index.html`, `sw.js`, ikon): unggah ke GitHub. Karena `sw.js` memakai stale-while-revalidate, **buka aplikasi dua kali** agar versi baru terbaca. Naikkan `VERSION` di `sw.js` bila daftar berkas cache berubah.

## Catatan penting

- Deploy Web App sebagai **Execute as: Me**, **Who has access: Anyone**. Mode yang meminta login Google tidak bisa tampil di dalam iframe.
- Agar bisa tampil di iframe domain lain, `doGet` di Apps Script biasanya perlu `.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)` pada `HtmlOutput`. Bila halaman kosong di GitHub Pages tetapi normal di URL `/exec`, periksa ini lebih dulu. (Belum bisa diverifikasi dari repositori, karena kode server tidak ada di sini.)
- URL `/exec` bersifat publik. Keamanan data harus dijaga di server (kode akses, batas percobaan); lihat `SARAN-SERVER.md`.
