# Arsip: SIRSA sebagai PWA (tidak dipakai SABS Infaq)

> Folder ini berisi sisa proyek SIRSA yang tercampur ke repositori SABS Infaq. Tidak ada yang di repositori utama memakainya. Berkas ini dipindahkan apa adanya (tanpa perubahan isi) dan bisa dihapus bila tidak diperlukan.
> Agar dapat dipakai, ia masih membutuhkan `config.js`, `Index.html`, `Api.gs`, dan ikon yang tidak ada di repositori.

Isi folder ini diunggah ke repositori GitHub. Backend tetap Google Apps Script + Google Sheets.

## Langkah

1. **Apps Script**: pastikan file `Api.gs` ada (berisi `doPost`). Hapus fungsi `pinOk_` di Api.gs karena sudah ada di Code.gs.
   Lalu Deploy > Manage deployments > Edit > New version > Deploy
   (Execute as: Me, Who has access: Anyone). Salin URL Web app (berakhiran `/exec`).
2. **config.js**: ganti `GANTI_DENGAN_URL_WEB_APP_ANDA/exec` dengan URL tadi.
3. **index.html**: taruh `Index.html` terbaru di folder ini, jalankan `python3 build.py Index.html`.
   (Tanpa Python: lihat bagian "Manual".)
4. **GitHub**: buat repositori, unggah semua isi folder (termasuk `icons/` dan `.nojekyll`).
   Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.
5. Buka `https://NAMA.github.io/REPO/` di Chrome HP > menu ⋮ > **Instal aplikasi**.
   iPhone: Safari > Bagikan > **Tambah ke Layar Utama**.

## Memperbarui
- Ubah tampilan: ganti `index.html` di GitHub (jalankan build.py lagi dari Index.html baru). Buka aplikasi 2 kali agar versi baru terbaca.
- Ubah server (Code.gs/Api.gs): simpan lalu deploy New version.

## Manual (tanpa build.py)
Salin Index.html menjadi index.html, lalu:
- hapus `<base target="_top">`
- tepat setelah `</title>` tempel isi blok HEAD di build.py
- tepat sebelum `</body>` tempel baris SW di build.py

## Fitur tambahan (frontend)
- **Sortir** di semua menu (klik judul kolom / bilah "Urutkan" di ponsel; pilihan urutan di Nilai Guru, Input Materi, Cetak Rapor).
- **Unduh CSV** di atas setiap tabel (pemisah titik koma, siap dibuka di Excel Indonesia).
- **Impor santri** dari CSV/Excel dan **Naik kelas / kelulusan** massal di menu Database Santri.
- **Batas nilai guru** (terendah/tertinggi) diatur di Pengaturan > Akademik & presensi.
- Tabel > 100 baris ditampilkan bertahap ("Tampilkan 100 lagi").
- Dashboard memperingatkan bila kode akses administrator belum dipasang.
- Catatan: perubahan ada di `index.html`. Jika Anda menyimpan `Index.html` (versi Apps Script), terapkan perubahan yang sama di sana sebelum menjalankan `build.py` lagi.
