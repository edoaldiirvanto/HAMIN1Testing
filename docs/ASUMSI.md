# Asumsi & Default Sementara — HPI Leave Management System

Dokumen ini mencatat keputusan default sementara yang belum dikunci di `docs/PRD.md` dan perlu dikonfirmasi oleh HRD PT Hutama Perdagangan Indonesia. Semua nilai di bawah ini dirancang untuk disimpan sebagai konfigurasi (bukan hardcoded di logika bisnis).

1. **Cuti Tahunan**: 12 hari kerja per tahun; hari kerja Senin–Jumat; tanpa *carry over* ke tahun berikutnya.
2. **Alur Persetujuan**: Karyawan → Atasan → HRD; HRD adalah pemberi keputusan final.
3. **Saldo Cuti**: Saldo dipotong saat pengajuan disetujui final oleh HRD; pembatalan pengajuan yang sudah disetujui membuat transaksi koreksi (penambahan kembali) di ledger saldo.
4. **Privasi Kalender**: Kalender tim dan kalender perusahaan hanya menampilkan nama karyawan dan tanggal cuti, tanpa alasan cuti.
5. **Notifikasi**: Notifikasi dalam aplikasi (*in-app notification*) saja pada tahap awal.
6. **Peran Manajemen**: Role baca-saja (*read-only*) untuk melihat dashboard ringkasan dan laporan.
7. **Status Pengajuan**: Status `Draft` menggunakan badge netral. Aksi "Diajukan" dicatat di lini masa (*timeline*), lalu status langsung menjadi `Menunggu Atasan`.
8. **Menu Administrator**: Mengikuti PRD 9.4; fitur "Keamanan & Sesi" serta "Backup & Pemeliharaan" masuk sebagai tab di halaman Konfigurasi Sistem.

9. **Penyederhanaan Jenis Cuti**: Cuti biasa hanya **Cuti Tahunan** (12 hari kerja/tahun). **Izin Sakit** (checkbox pada form Ajukan Cuti) dan **Cuti Melahirkan** (halaman terpisah, 3–6 bulan dengan surat dokter) tidak memotong saldo Cuti Tahunan.
10. **Kelayakan Cuti Melahirkan**: Hanya akun karyawan dengan jenis kelamin Perempuan dan status pernikahan Menikah yang dapat melihat dan mengajukan Cuti Melahirkan. Kelayakan diperiksa di sisi server; menu hanya ditampilkan jika data profil memenuhi syarat.
11. **Saldo Cuti Tahunan**: Setiap akun karyawan memperoleh alokasi awal 12 hari kerja pada tahun berjalan; saldo dipotong setelah persetujuan final HRD. Izin Sakit dan Cuti Melahirkan tidak mengurangi saldo ini.
12. **Data Profil Karyawan**: Jenis kelamin dan status pernikahan dikelola oleh Admin pada Manajemen Pengguna.
13. **Penyimpanan Lampiran**: Berkas PDF/JPG/PNG (maks 4 MB total) disimpan di private S3-compatible bucket (`AWS_*`, `S3_BUCKET`) dan diunduh melalui endpoint berotorisasi.
