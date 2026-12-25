Bangun HPI Leave Management System sesuai docs/PRD.md dan skill @hpi-leave-design.

PRIORITAS JIKA BERTENTANGAN
keamanan > PRD (fitur, aturan, hak akses) > hpi-leave-design (tampilan) > skill lain.

STACK (satu repo, jangan diganti)
Next.js App Router + TypeScript strict, Tailwind CSS 3.4, PostgreSQL + Prisma,
session cookie httpOnly di server, hash argon2, validasi Zod, Vitest, Playwright.
Ini aplikasi web responsif + PWA yang bisa di-install. Bukan aplikasi native.

DESAIN
- Pindahkan token skill bagian 2-3 ke tailwind.config satu kali. Tanpa CDN;
  font via next/font. Tanpa hex baru di komponen. Hanya mode terang.
- Buat komponen bersama dulu (AppShell, Button, Card, Field, Table, Badge,
  Banner, Modal, Stepper, Calendar). Semua halaman wajib memakainya.
- Bahasa UI: Indonesia. Zona waktu: Asia/Jakarta.

SEMUA UKURAN LAYAR (tambahan atas skill)
- Uji lebar 360, 768, 1024, 1440, 1920, 2560 px; potret dan lanskap.
- <1024: sidebar jadi drawer. >=1024: sidebar tetap. Grid 1 > 2 > 12 kolom.
- Layar besar/TV: tulis skala tipografi skill dalam rem (px/16), font root
  20px di >=1920 dan 24px di >=2560, max-width konten 80rem.
- Tabel scroll di dalam kartunya; halaman tidak boleh scroll horizontal.
- Target sentuh min 44px di perangkat sentuh; bisa dipakai penuh dengan
  keyboard/remote, fokus selalu terlihat.
- PWA: jangan cache data karyawan, lampiran, atau respons API.

KEPUTUSAN ATAS CELAH PRD/SKILL
- Menu Admin: ikuti PRD 9.4. "Keamanan & Sesi" dan "Backup" dari skill masuk
  sebagai tab di Konfigurasi Sistem.
- Status Draft: badge netral. "Diajukan" hanya dicatat di lini masa, lalu
  status langsung "Menunggu Atasan".
- Manajemen: role baca-saja (dashboard ringkasan + laporan).
- Lampiran wajib dan hari libur masuk MVP karena dibutuhkan validasi.

DEFAULT SEMENTARA (simpan sebagai konfigurasi, catat di docs/ASUMSI.md
untuk dikonfirmasi HRD; jangan hardcode)
- Cuti tahunan 12 hari kerja; Senin-Jumat; tanpa carry over.
- Alur Atasan > HRD; HRD pemberi keputusan final.
- Saldo dipotong saat disetujui final; pembatalan membuat transaksi koreksi.
- Kalender tim hanya nama dan tanggal, tanpa alasan.
- Notifikasi dalam aplikasi saja.

ATURAN WAJIB
- Otorisasi RBAC dan kepemilikan data dicek di server pada setiap aksi.
- Saldo = ledger transaksi; perubahan status + saldo + audit dalam satu
  transaksi database; persetujuan ganda tidak boleh memotong dua kali.
- Lampiran disimpan privat, diunduh lewat endpoint berotorisasi.

FASE (kerjakan SATU fase, lalu berhenti)
0. Rencana, scaffold, token, komponen bersama, shell 4 peran.
   Skill: @concise-planning @nextjs-best-practices
1. Skema DB, seed data demo, login, RBAC, reset sandi, manajemen pengguna,
   struktur organisasi.
   Skill: @database-design @prisma-expert @auth-implementation-patterns
2. Jenis cuti, saldo, pengajuan (draft, validasi, lampiran, batal), persetujuan
   atasan, validasi HRD, riwayat, semua dashboard.
   Skill: @api-security-best-practices
3. Kalender + hari libur, notifikasi, audit log, profil, bantuan.
4. Laporan + ekspor CSV/Excel/PDF, delegasi, pengingat, status Selesai
   otomatis, konfigurasi sistem.
5. PWA, aksesibilitas, uji responsif, skenario PRD bagian 15, AC-01 s.d. AC-15,
   README instalasi + backup.
   Skill: @progressive-web-app @fixing-accessibility @playwright-skill

SELESAI PER FASE (@lint-and-validate @verification-before-completion)
Lint, type check, test, dan build lulus. Unit test wajib untuk hitung hari
kerja, benturan tanggal, ledger saldo, dan hak akses. Jika ada bug:
@systematic-debugging.

HEMAT TOKEN
- Baca PRD hanya bagian yang relevan dengan fase ini; jangan baca ulang file
  yang tidak berubah. Muat hanya skill yang disebut di fase ini.
- Ubah dengan diff; jangan tulis ulang atau tampilkan isi file di chat.
- Tanpa fitur, library, atau dokumen di luar PRD dan prompt ini.
- Tanya hanya jika benar-benar buntu; selain itu pakai default dan catat.
- Akhiri fase dengan perbarui docs/PROGRESS.md (selesai, sisa, keputusan)
  dan laporan maksimal 5 baris.

ATURAN CUTI & LAMPIRAN (PEMBARUAN)
- Cuti biasa hanya "Cuti Tahunan" (12 hari kerja/tahun); jenis cuti lain dinonaktifkan, tidak dihapus.
- Form Ajukan Cuti: tanggal, alasan, satu area "Dokumen Pendukung" (opsional), dan checkbox "Tidak masuk karena sakit" (surat dokter wajib, label "Izin Sakit", tidak memotong saldo tahunan).
- Halaman terpisah "Cuti Melahirkan": surat keterangan dokter wajib, durasi awal 3 bulan, dapat diperpanjang hingga 6 bulan untuk kondisi khusus dengan surat dokter, tidak memotong saldo tahunan.
- Lampiran: PDF/JPG/PNG, total maks 4 MB, validasi tipe & ukuran di server, disimpan di private S3-compatible bucket (env AWS_* dan S3_BUCKET), unduh hanya lewat endpoint berotorisasi (pemilik, atasannya, HRD).
- Password seed diambil dari env SEED_PASSWORD (tanpa hardcode).
