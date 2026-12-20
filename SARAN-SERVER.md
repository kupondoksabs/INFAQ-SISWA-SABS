# Saran yang butuh perubahan di Apps Script (Code.gs / Api.gs)

Kode server tidak ada di repositori ini, jadi belum diubah. Contoh kode di bawah **belum diuji**; sesuaikan dengan Code.gs Anda.

## 1. Batasi percobaan kode akses salah
Di tempat `pinOk_` dipanggil, hitung kegagalan per peran dengan CacheService. `LockService` mencegah dua permintaan bersamaan sama-sama membaca hitungan lama:

```js
var MAX_GAGAL = 5, KUNCI_DETIK = 600;      // 5 kali salah -> tunggu 10 menit

function tooMany_(who) {
  var n = +(CacheService.getScriptCache().get('fail_' + who) || 0);
  return n >= MAX_GAGAL;
}
function noteFail_(who) {
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var c = CacheService.getScriptCache(), k = 'fail_' + who;
    c.put(k, String(+(c.get(k) || 0) + 1), KUNCI_DETIK);
  } finally { lock.releaseLock(); }
}
function clearFail_(who) {                 // panggil saat PIN benar
  CacheService.getScriptCache().remove('fail_' + who);
}
```
Panggil `tooMany_` sebelum memeriksa PIN (tolak dengan pesan "Terlalu banyak percobaan"), `noteFail_` saat PIN salah, dan `clearFail_` saat benar.

Catatan: hitungan per peran berarti orang asing bisa sengaja mengunci peran administrator selama 10 menit. Bila itu jadi masalah, tambahkan pengenal perangkat (label perangkat yang sudah dikirim klien) ke kunci cache, atau naikkan `KUNCI_DETIK` secara bertahap.

## 2. Jejak perubahan (audit log)
Buat sheet `Log` (waktu, perangkat/peran, kunci data, kolom, nilai lama, nilai baru). Di fungsi `sync` (yang menerima `ops` dari klien), tambahkan satu baris log per op sebelum menulis ke sheet data. Klien sudah mengirim label perangkat/peran (`LABEL`) pada setiap sinkronisasi. Tulis semua baris log sekaligus dengan satu `setValues` agar cepat.

## 3. Logo & tanda tangan di Drive
Saat ini disimpan sebagai teks base64 di satu sel (batas 50.000 karakter). Simpan sebagai file di folder Drive, simpan hanya ID file di pengaturan, lalu sajikan lewat fungsi `getImage(id)` yang mengembalikan data URL.

## 4. Pecah kode frontend
Pecah `Index.html` (versi Apps Script) menjadi beberapa berkas (inti, multi-perangkat, filter, peran, ponsel, sortir) dan sisipkan lewat `HtmlService.createTemplateFromFile` + `include()`. Belum dilakukan karena alur kerja saat ini bertumpu pada satu `Index.html`.
