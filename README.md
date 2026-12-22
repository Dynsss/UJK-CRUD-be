# Backend Data Siswa (Express.js + MySQL)

REST API untuk operasi CRUD **Data Siswa** menggunakan Node.js, Express.js, dan MySQL.

## Persiapan Database
1. Pastikan MySQL server sudah berjalan.
2. Jalankan file SQL [schema.sql](database/schema.sql) di MySQL (via phpMyAdmin, MySQL Workbench, atau CLI) untuk membuat database `db_sekolah`, tabel `siswa`, `jurusan`, `log_aktivitas_siswa`, beserta stored procedure, function, dan trigger.
3. Sesuaikan konfigurasi koneksi pada file `.env`.

## Menjalankan Aplikasi
```bash
npm install
npm run dev
```
Server akan berjalan di `http://localhost:5000`.

## Daftar Endpoint
- `GET /api/siswa` — Ambil semua data siswa (mendukung query `?search=`)
- `GET /api/siswa/:id` — Ambil detail siswa berdasarkan ID
- `POST /api/siswa` — Tambah data siswa baru
- `PUT /api/siswa/:id` — Perbarui data siswa berdasarkan ID
- `DELETE /api/siswa/:id` — Hapus data siswa berdasarkan ID
- `GET /api/jurusan` — Ambil daftar master jurusan
