# Saran yang butuh perubahan di Apps Script (Code.gs / Api.gs)

Bagian ini tidak ada di repositori, jadi belum diubah. Contoh kode di bawah BELUM diuji; sesuaikan dengan Code.gs Anda.

## 1. Batasi percobaan kode akses salah
Di tempat `pinOk_` dipanggil, hitung kegagalan per peran dengan CacheService:

```js
function tooMany_(who) {
  var c = CacheService.getScriptCache(), k = 'fail_' + who, n = +(c.get(k) || 0);
  return n >= 5;                       // 5 kali salah -> tunggu 10 menit
}
function noteFail_(who) {
  var c = CacheService.getScriptCache(), k = 'fail_' + who;
  c.put(k, String(+(c.get(k) || 0) + 1), 600);
}
```
Panggil `tooMany_` sebelum memeriksa PIN (tolak dengan pesan "Terlalu banyak percobaan"), dan `noteFail_` saat PIN salah.

## 2. Jejak perubahan (audit log)
Buat sheet `Log` (waktu, perangkat/peran, kunci data, kolom, nilai lama, nilai baru). Di fungsi `sync` (yang menerima `ops` dari klien), tambahkan satu baris log per op sebelum menulis ke sheet data. Klien sudah mengirim label perangkat/peran (`LABEL`) pada setiap sinkronisasi.

## 3. Logo & tanda tangan di Drive
Saat ini disimpan sebagai teks base64 di satu sel (batas 50.000 karakter). Simpan sebagai file di folder Drive, simpan hanya ID file di pengaturan, lalu sajikan lewat fungsi `getImage(id)` yang mengembalikan data URL.

## 4. Pecah kode frontend
Pecah `Index.html` menjadi beberapa berkas (inti, multi-perangkat, filter, peran, ponsel, sortir) dan gabungkan lewat `build.py`. Belum dilakukan karena alur kerja Anda bertumpu pada satu `Index.html` untuk Apps Script.
