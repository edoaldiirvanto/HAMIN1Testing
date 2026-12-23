# HPI Leave Management System

Aplikasi web responsif & PWA untuk pengelolaan cuti karyawan **PT Hutama Perdagangan Indonesia** (zona waktu `Asia/Jakarta`).

## Prasyarat

- Node.js 20+
- PostgreSQL 15+
- File `.env` berisi `DATABASE_URL`

## Instalasi & Menjalankan

```bash
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm run dev
```

Aplikasi berjalan di `http://localhost:3000`.

## Validasi & Build Produksi

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

## Akun Demo

Semua akun demo menggunakan kata sandi: `HpiDemo2026!`

| Peran | Email |
|---|---|
| Karyawan | `karyawan@hpi.co.id` |
| Atasan | `atasan@hpi.co.id` |
| HRD | `hrd@hpi.co.id` |
| Admin | `admin@hpi.co.id` |
| Manajemen | `manajemen@hpi.co.id` |

## Backup Database PostgreSQL

```bash
pg_dump "$DATABASE_URL" > backup-hpi-leave.sql
```
