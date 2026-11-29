# EduTK – Aplikasi Manajemen Siswa TK Kasih Bunda

Aplikasi web untuk guru dan admin TK Kasih Bunda dalam mengelola data siswa. Proyek ini dikembangkan bertahap sejak Pekan 2 (HTML), lalu CSS, Bootstrap, JavaScript, dan React, dan pada Pekan 9-11 dilanjutkan dengan backend **NestJS**, basis data **PostgreSQL** (Prisma ORM), serta autentikasi **JWT**.

Resource utama yang dikelola: **Siswa** (CRUD lengkap). Akun guru/admin dibuat lewat registrasi dan semua endpoint siswa hanya bisa diakses setelah login.

## Teknologi

| Bagian | Teknologi |
|---|---|
| Backend | NestJS, TypeScript, class-validator |
| Database | PostgreSQL + Prisma ORM |
| Autentikasi & keamanan | JWT (`@nestjs/jwt`), bcrypt, helmet, `@nestjs/throttler` |
| Frontend | React + Vite |

## Struktur Repositori

```
tk-kasih-bunda-frontend/        <- frontend React (root repo)
├── src/                        <- komponen React (LoginPage, SiswaPage, api.js, ...)
├── docs/screenshots/           <- bukti screenshot setiap tahap
└── edutk-backend/              <- backend NestJS
    ├── prisma/schema.prisma    <- model Siswa dan User
    ├── src/
    │   ├── auth/               <- register, login, JwtAuthGuard
    │   ├── siswa/              <- controller, service, DTO, entity
    │   ├── prisma/             <- PrismaService
    │   ├── app.module.ts
    │   └── main.ts             <- helmet, ValidationPipe, CORS
    └── requests.http           <- pengujian endpoint (REST Client)
```

## Cara Menjalankan

### Backend
```bash
cd edutk-backend
npm install
cp .env.example .env      # isi DATABASE_URL dan JWT_SECRET
npx prisma migrate dev --name init
npm run start:dev         # http://localhost:3000
```

Isi `.env`:
```
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/edutk?schema=public"
JWT_SECRET="string-acak-yang-panjang"
JWT_EXPIRES_IN="1h"
PORT=3000
FRONTEND_URL="http://localhost:5173"
```
Database `edutk` harus dibuat dulu di PostgreSQL. File `.env` tidak ikut ke repositori.

### Frontend
```bash
# di root repositori
npm install
npm run dev               # http://localhost:5173
```

Alur pemakaian: daftarkan akun lewat `POST /auth/register` (lihat `edutk-backend/requests.http`), lalu login di halaman utama dan kelola data siswa.

## Daftar Endpoint

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| POST | `/auth/register` | publik | Daftar akun, password di-hash bcrypt |
| POST | `/auth/login` | publik | Mengembalikan `accessToken`, dibatasi 5 percobaan per menit |
| POST | `/siswa` | JWT | Tambah siswa |
| GET | `/siswa` | JWT | Semua siswa, opsional `?kelompok=A` |
| GET | `/siswa/statistik` | JWT | Total siswa dan jumlah per kelompok |
| GET | `/siswa/:id` | JWT | Satu siswa |
| PATCH | `/siswa/:id` | JWT | Ubah siswa |
| DELETE | `/siswa/:id` | JWT | Hapus siswa |

---

## Tugas Pekan 9 – NestJS Dasar + Struktur MVC

- **Data utama:** Siswa, dibuat dengan `nest g resource`. Entity memiliki 9 field bertipe beragam: `id` (number), `nisn`, `nama`, `namaOrangTua`, `alamat` (string), `tanggalLahir` (Date), `jenisKelamin` (enum L/P), `kelompok` (A/B), `aktif` (boolean). Lihat `src/siswa/entities/siswa.entity.ts`.
- **Service:** CRUD lengkap (`create`, `findAll`, `findOne`, `update`, `remove`) di `src/siswa/siswa.service.ts`.
- **Controller:** method `GET`, `POST`, `PATCH`, `DELETE`; Service di-inject lewat constructor (dependency injection) di `src/siswa/siswa.controller.ts`.
- **DTO dan validasi** (`class-validator`, `ValidationPipe` global di `main.ts`): `@IsString`, `@Length`, `@Matches`, `@MinLength`, `@IsDateString`, `@IsIn`, `@IsNotEmpty`, `@IsOptional`, `@IsBoolean`.
- **Penanganan error:** `NotFoundException` (404, id tidak ditemukan) dan `ConflictException` (409, NISN ganda).
- **Frontend:** halaman Data Siswa terhubung ke backend (tambah, ubah, hapus).

**Screenshot:**

| Bukti | Gambar |
|---|---|
| POST (create) | ![POST siswa](docs/screenshots/t9-post-siswa.png) |
| GET semua | ![GET siswa](docs/screenshots/t9-get-siswa.png) |
| GET satu | ![GET siswa by id](docs/screenshots/t9-get-siswa-id.png) |
| PATCH (update) | ![PATCH siswa](docs/screenshots/t9-patch-siswa.png) |
| DELETE | ![DELETE siswa](docs/screenshots/t9-delete-siswa.png) |
| Validasi gagal (400) | ![400](docs/screenshots/t9-error-400.png) |
| Data tidak ditemukan (404) | ![404](docs/screenshots/t9-error-404.png) |
| NISN ganda (409) | ![409](docs/screenshots/t9-error-409.png) |
| Alur penuh di frontend | ![Frontend](docs/screenshots/t9-frontend.png) |

## Tugas Pekan 10 – REST API + PostgreSQL + Prisma ORM

- **Database:** PostgreSQL lokal, database `edutk`.
- **Model Prisma:** `Siswa` dan `User` di `edutk-backend/prisma/schema.prisma`.
- **Migrasi awal:** `npx prisma migrate dev --name init`.
- **PrismaService** (`src/prisma/prisma.service.ts`) dipasang sebagai provider global dan dipakai `SiswaService` menggantikan array di memori, tanpa mengubah controller.
- **Data permanen:** data tetap ada setelah server di-restart.
- **Query lanjutan (opsional):** filter `where` lewat `?kelompok=` dan statistik (`count` + `groupBy`) di `/siswa/statistik`.

**Screenshot:**

| Bukti | Gambar |
|---|---|
| Migrasi berhasil | ![Migrasi](docs/screenshots/t10-migrasi.png) |
| Tabel di Prisma Studio / pgAdmin | ![Tabel](docs/screenshots/t10-tabel.png) |
| Data tetap ada setelah restart | ![Restart](docs/screenshots/t10-restart.png) |
| Filter kelompok | ![Filter](docs/screenshots/t10-filter.png) |
| Statistik | ![Statistik](docs/screenshots/t10-statistik.png) |
| Tampilan desktop | ![Desktop](docs/screenshots/t10-desktop.png) |
| Tampilan mobile | ![Mobile](docs/screenshots/t10-mobile.png) |

## Tugas Pekan 11 – JWT Auth + Keamanan Dasar

### Autentikasi (JWT)
| Fitur | Lokasi kode |
|---|---|
| Registrasi, password di-hash bcrypt (10 salt rounds) | `src/auth/auth.service.ts` (`register`) |
| Login dan penerbitan JWT | `src/auth/auth.service.ts` (`login`), konfigurasi di `src/auth/auth.module.ts` |
| Proteksi endpoint privat (401 tanpa token atau token tidak valid) | `src/auth/jwt-auth.guard.ts`, dipasang dengan `@UseGuards` di `src/siswa/siswa.controller.ts` |
| Token dikirim lewat header `Authorization: Bearer <token>` | `src/api.js` (frontend) |

### Keamanan dasar
| Fitur | Lokasi kode |
|---|---|
| Security header (helmet) | `src/main.ts` |
| Rate limiting login (5 percobaan/menit, sisanya 429) | `@Throttle` di `src/auth/auth.controller.ts`, `ThrottlerModule` di `src/app.module.ts` |
| Validasi input dan pembuangan field tak dikenal | `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`) di `src/main.ts` |

### Mitigasi ancaman: SQL Injection
Semua akses basis data memakai Prisma Client, yang mengirim query berparameter sehingga input pengguna tidak digabung langsung ke string SQL. Selain itu `ValidationPipe` menolak input yang tidak sesuai DTO, misalnya NISN harus 10 digit angka, dan `ParseIntPipe` memastikan `:id` berupa angka.

**Screenshot:**

| Bukti | Gambar |
|---|---|
| Response login berisi `accessToken` | ![Login](docs/screenshots/t11-login.png) |
| Header `Authorization: Bearer ...` (tab Network) | ![Bearer](docs/screenshots/t11-bearer.png) |
| Response 401 tanpa token | ![401](docs/screenshots/t11-401.png) |
| Tabel `User`, password ter-hash | ![Hash](docs/screenshots/t11-hash.png) |
| Security header helmet aktif | ![Helmet](docs/screenshots/t11-helmet.png) |
| Response 429 setelah login berulang | ![429](docs/screenshots/t11-429.png) |

---

Dibuat oleh Rosa Ardila (103022400022), S1 Rekayasa Perangkat Lunak, Universitas Telkom.
