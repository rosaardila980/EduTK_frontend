# EduTK Backend

Backend aplikasi manajemen siswa PAUD/TK (EduTK) — NestJS + Prisma + PostgreSQL, dengan autentikasi JWT.

## Fitur
- CRUD data siswa (`/siswa`) dengan validasi DTO (class-validator) dan error handling (404, 409)
- Penyimpanan permanen PostgreSQL via Prisma ORM
- Registrasi & login (password di-hash bcrypt), JWT, Guard untuk endpoint privat
- Keamanan dasar: helmet (security header) + rate limiting login (429)
- Endpoint lanjutan: filter `?kelompok=A` dan `/siswa/statistik`

## Menjalankan
```bash
npm install
cp .env.example .env        # isi DATABASE_URL & JWT_SECRET
npx prisma migrate dev --name init
npm run start:dev
```
Uji endpoint lewat `requests.http` (ekstensi REST Client VS Code).

## Screenshot
Lihat folder `docs/screenshots`.
