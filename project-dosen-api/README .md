# Project Dosen API

API CRUD untuk entitas `dosen` menggunakan Express + MySQL.
Fitur: filter, sorting, pagination.

## Setup
1. Clone repo
2. `npm install`
3. Buat database MySQL `kampus` dan tabel `dosen` (lihat file SQL di README)
4. Edit `config/db.js` jika perlu (user/password/database)
5. Jalankan: `npm start`
6. API base: `http://localhost:3000`

## Endpoints
- GET /dosen
  - params: prodi, gender, sort, order, page, limit
  - contoh: `/dosen?prodi=Informatika&sort=nama_dosen&order=asc&page=1&limit=5`
- GET /dosen/:nidn
- POST /dosen
  - body JSON: { "nidn":"1004","nama_dosen":"Nama","gender":"L","prodi":"TI","email":"a@b.com" }
- PUT /dosen/:nidn
- DELETE /dosen/:nidn
