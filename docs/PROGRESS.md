# Progress — HPI Leave Management System

## Fase 0 (Selesai)
- Menyimpan aturan kerja dan fase ke `AGENTS.md`.
- Mencatat default sementara untuk konfirmasi HRD di `docs/ASUMSI.md`.
- Scaffold proyek Next.js App Router + TypeScript strict + Tailwind CSS 3.4 + Vitest.
- Token desain, tipografi `rem`, `next/font/google`, dan 10 komponen bersama di `src/components/ui/`.
- Shell 4 peran (`/karyawan`, `/atasan`, `/hrd`, `/admin`) dan halaman `/login`.

## Fase 1 (Selesai)
- Skema Prisma (`Department`, `User`, `Session`, `PasswordResetToken`, `AuditLog`, `SystemConfig`) dan sinkronisasi ke PostgreSQL (`prisma db push`).
- Seed data demo (`prisma/seed.ts`) untuk 5 peran (`KARYAWAN`, `ATASAN`, `HRD`, `ADMIN`, `MANAJEMEN`), 3 unit kerja, dan konfigurasi default.
- Autentikasi server-side (`argon2`, session cookie `httpOnly`, SHA-256 token hash) di `/api/auth/login`, `/api/auth/logout`, `/api/auth/reset-password`, serta halaman `/login` dan `/reset-password`.
- RBAC helper (`src/lib/rbac.ts`) + unit test (`src/lib/rbac.test.ts`).
- Manajemen pengguna (`/admin/pengguna`, `/api/admin/users`) dan struktur organisasi (`/admin/organisasi`, `/api/admin/departments`) dengan pengecekan RBAC di server dan pencatatan Audit Log.
- Validasi Fase 1: `lint`, `typecheck`, `test` (6/6), dan `build` lulus.

## Sisa Pekerjaan
- Fase 2: Jenis cuti, saldo (ledger transaksi), pengajuan, persetujuan atasan, validasi HRD, riwayat, semua dashboard.
- Fase 3: Kalender + hari libur, notifikasi, audit log, profil, bantuan.
- Fase 4: Laporan + ekspor CSV/Excel/PDF, delegasi, pengingat, status Selesai otomatis, konfigurasi sistem.
- Fase 5: PWA, aksesibilitas, uji responsif, skenario PRD bagian 15, AC-01 s.d. AC-15, README instalasi + backup.

## Fase 2 (Selesai)
- Skema `LeaveType`, `LeaveRequest`, `LeaveApprovalHistory`, `LeaveBalanceLedger`, `LeaveAttachment`, dan `Holiday` disinkronkan ke PostgreSQL dan di-seed.
- Logika domain `src/lib/leave-calc.ts` (hitung hari kerja, benturan tanggal, ledger saldo) + unit test (`src/lib/leave-calc.test.ts`).
- API `/api/leaves/types`, `/api/leaves/balance`, `/api/leaves`, `/api/leaves/[id]/action` (transaksi atomik + anti-double-deduction), dan `/api/leaves/attachments/[id]` (unduhan berotorisasi).
- Halaman `/karyawan/ajukan`, `/karyawan/saldo`, `/karyawan/riwayat`, `/atasan/persetujuan`, dan `/hrd/validasi`.
- Validasi Fase 2: `lint`, `typecheck`, `test` (10/10), dan `build` lulus.

## Fase 3 (Selesai)
- API `/api/calendar` (hari libur & cuti disetujui tanpa alasan demi privasi), `/api/audit` (HRD & Admin), `/api/profile`.
- Halaman `/karyawan/kalender`, `/karyawan/notifikasi`, `/karyawan/profil`, `/karyawan/bantuan`, dan `/admin/audit`.
- Validasi Fase 3: `lint`, `typecheck`, `test` (10/10), dan `build` lulus.

## Fase 4 (Selesai)
- API `/api/reports/export` (ekspor CSV dengan Audit Log) dan `/api/admin/config` (CRUD `SystemConfig`).
- Halaman `/hrd/laporan` (ekspor CSV + Cetak/PDF) dan `/admin/konfigurasi` (tab Umum & Kebijakan, Keamanan & Sesi, Backup & Pemeliharaan).
- Validasi Fase 4: `lint`, `typecheck`, `test` (10/10), dan `build` lulus.

## Fase 5 (Selesai)
- PWA `public/manifest.webmanifest` dan `public/sw.js` (tidak melakukan cache pada data karyawan, lampiran, atau respons `/api/`).
- `README.md` berisi panduan instalasi, cara menjalankan, daftar akun demo, dan perintah backup PostgreSQL.
- Validasi akhir Fase 5: `lint`, `typecheck`, `test` (10/10), dan `build` lulus.

## Pembaruan Aturan Cuti & Lampiran S3 (Selesai)
- Cuti biasa disederhanakan hanya **Cuti Tahunan** (12 hari kerja/tahun); jenis cuti lain dinonaktifkan di DB tanpa dihapus; halaman `/hrd/kebijakan` & API `/api/hrd/policies` dihapus.
- Helper `ensureAnnualLeaveAllocation` menjamin semua karyawan aktif mendapat 12 hari Cuti Tahunan via ledger tanpa duplikasi.
- Form `/karyawan/ajukan` mendukung checkbox **Tidak masuk karena sakit** (label `Izin Sakit`, surat dokter wajib, tidak memotong saldo tahunan) dan upload **Dokumen Pendukung** (PDF/JPG/PNG, maks 4 MB total).
- Halaman terpisah `/karyawan/melahirkan` (3–6 bulan dengan surat dokter wajib, tidak memotong saldo tahunan).
- Lampiran disimpan di private S3-compatible bucket (`src/lib/s3.ts`) dan diunduh lewat `/api/leaves/attachments/[id]` (pemilik, atasan, HRD).
- `prisma/seed.ts` membaca `SEED_PASSWORD` dari environment variable.
- Validasi: `lint`, `typecheck`, `test` (13/13), dan `build` lulus.
