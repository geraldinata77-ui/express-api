# Aplikasi Restoran - Kelola Pesanan

Proyek ini adalah aplikasi manajemen pesanan restoran sederhana menggunakan Node.js, Express, EJS, dan MariaDB.

## Struktur Proyek

- `app.js` - Server Express utama dan rute CRUD.
- `package.json` - Konfigurasi npm dan dependensi.
- `public/style.css` - Styling untuk tampilan antarmuka.
- `views/` - Template EJS untuk halaman daftar, tambah, dan edit.
- `views/partials/` - Partial layout header dan footer.
- `database.sql` - Skrip untuk membuat database dan tabel.

## Prasyarat

- Node.js v18+ atau lebih baru
- MariaDB atau MySQL terpasang

## Instalasi

1. Buka terminal di folder proyek:
   ```bash
   cd "c:\Users\Admin\Documents\Fake Projects Github\1"
   ```
2. Pasang dependensi:
   ```bash
   npm install
   ```

## Konfigurasi Database

1. Buat database dan tabel menggunakan file `database.sql`.
   - Jalankan di MariaDB/MySQL:
     ```sql
     SOURCE path/to/database.sql;
     ```
2. Pastikan koneksi di `app.js` cocok dengan pengaturan lokal:
   - `host`
   - `user`
   - `password`
   - `database`

## Menjalankan Aplikasi

Jalankan server dengan perintah:

```bash
npm start
```

Buka browser di:

```
http://localhost:8089
```

## Fitur

- Menampilkan daftar pesanan
- Menambahkan pesanan baru
- Mengubah pesanan
- Menghapus pesanan
- Status pesanan: `baru`, `siap`, `selesai`

## Catatan

- Jika ingin mengganti port, ubah nilai `port` di `app.js`.
- Pastikan folder `public/` dan file `views/` tetap ada agar aplikasi menampilkan halaman dengan benar.
