# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Sistem Informasi Manajemen Cuti Karyawan

### PT Hutama Perdagangan Indonesia (PT HPI)

  -----------------------------------------------------------------------
  Informasi                           Keterangan
  ----------------------------------- -----------------------------------
  Nama Produk                         HPI Leave Management System

  Jenis Produk                        Website aplikasi internal
                                      (responsive web application)

  Organisasi                          PT Hutama Perdagangan Indonesia

  Versi Dokumen                       1.0

  Tanggal                             21 Desember 2026

  Status                              Draft kebutuhan produk

  Pemilik Produk                      Manajemen / HRD PT HPI
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 1. Ringkasan Produk

HPI Leave Management System adalah aplikasi internal berbasis web untuk
mengelola proses pengajuan, pemeriksaan, persetujuan, pencatatan, dan
pelaporan cuti karyawan PT Hutama Perdagangan Indonesia. Sistem
dirancang untuk menggantikan proses manual atau proses yang tersebar
melalui pesan dan dokumen, sehingga informasi cuti dapat dikelola secara
terpusat, transparan, terdokumentasi, dan mudah ditelusuri.

Karyawan dapat melihat hak dan sisa cuti, mengajukan cuti, memantau
status permohonan, serta melihat riwayat cuti. Atasan dapat memeriksa
permohonan anggota tim dan memberikan rekomendasi atau persetujuan
sesuai kewenangan. HRD melakukan validasi administratif, pemeriksaan
saldo dan kebijakan, serta persetujuan akhir atau pencatatan sesuai alur
yang ditetapkan perusahaan.

Aplikasi juga menyediakan kalender perusahaan untuk menampilkan cuti
yang telah disetujui, hari libur nasional, hari libur perusahaan, agenda
perusahaan, dan informasi ketidakhadiran yang relevan. Akses terhadap
informasi kalender harus mengikuti hak akses dan pengaturan privasi.

## 2. Latar Belakang dan Permasalahan

Pengelolaan cuti membutuhkan koordinasi antara karyawan, atasan
langsung, dan HRD. Apabila proses masih dilakukan secara manual,
beberapa kendala yang berpotensi muncul adalah:

1.  Karyawan kesulitan mengetahui saldo cuti terbaru.
2.  Pengajuan cuti tersebar di berbagai media sehingga sulit dilacak.
3.  Atasan dan HRD tidak selalu memperoleh informasi permohonan secara
    tepat waktu.
4.  Pemeriksaan jadwal cuti anggota tim membutuhkan waktu lebih lama.
5.  Riwayat persetujuan, penolakan, dan perubahan permohonan tidak
    terdokumentasi secara terpusat.
6.  HRD perlu merekap data cuti secara manual untuk kebutuhan
    administrasi dan laporan.
7.  Risiko kesalahan perhitungan saldo atau pencatatan tanggal cuti.
8.  Manajemen kesulitan memperoleh gambaran tingkat ketidakhadiran
    karyawan per unit, cabang, atau periode.

Sistem ini diharapkan menjadi satu sumber data resmi untuk administrasi
cuti karyawan.

## 3. Tujuan Produk

### 3.1 Tujuan utama

-   Mendigitalisasi proses pengajuan dan persetujuan cuti.
-   Menyediakan informasi saldo cuti yang jelas dan dapat ditelusuri.
-   Mempercepat koordinasi antara karyawan, atasan, dan HRD.
-   Menyediakan kalender cuti dan agenda perusahaan yang terintegrasi.
-   Mengurangi kesalahan administrasi dan pencatatan.
-   Menyediakan laporan yang mendukung pengawasan dan pengambilan
    keputusan manajemen.

### 3.2 Indikator keberhasilan

  -----------------------------------------------------------------------
  Indikator                           Target awal
  ----------------------------------- -----------------------------------
  Pengajuan cuti tercatat melalui     100% setelah masa implementasi
  sistem                              

  Permohonan dapat dilacak statusnya  100% permohonan

  Saldo cuti diperbarui otomatis      100% transaksi yang memenuhi aturan
  setelah proses final                

  Riwayat tindakan persetujuan        100% tindakan
  tersimpan                           

  Laporan cuti dapat difilter dan     Tersedia untuk HRD
  diekspor                            

  Tampilan dapat digunakan di ponsel  Responsif pada perangkat utama
  dan desktop                         
  -----------------------------------------------------------------------

Target waktu penyelesaian persetujuan perlu ditentukan bersama HRD dan
manajemen setelah proses bisnis perusahaan dikonfirmasi.

## 4. Ruang Lingkup Produk

### 4.1 Fitur dalam ruang lingkup (In Scope)

1.  Login, logout, dan pengelolaan sesi.
2.  Hak akses berdasarkan peran pengguna.
3.  Dashboard karyawan, atasan, HRD, dan administrator.
4.  Profil dan data kepegawaian dasar.
5.  Pengaturan jenis cuti dan kebijakan cuti.
6.  Pengelolaan saldo dan hak cuti.
7.  Formulir pengajuan cuti.
8.  Validasi administratif oleh HRD.
9.  Pemeriksaan dan persetujuan atasan.
10. Persetujuan akhir atau pencatatan final oleh HRD sesuai kebijakan.
11. Riwayat pengajuan dan detail proses persetujuan.
12. Kalender cuti dan kalender perusahaan.
13. Notifikasi dan pengingat.
14. Lampiran dokumen pendukung.
15. Laporan dan ekspor data.
16. Audit log aktivitas penting.
17. Pengaturan hari libur nasional dan hari libur perusahaan.

### 4.2 Di luar ruang lingkup versi awal (Out of Scope)

-   Penggajian dan perhitungan payroll.
-   Absensi biometrik atau perangkat fingerprint.
-   Pengelolaan perjalanan dinas secara menyeluruh.
-   Penilaian kinerja karyawan.
-   Integrasi otomatis dengan sistem eksternal yang belum ditentukan.
-   Aplikasi native Android/iOS terpisah. Versi awal menggunakan web
    responsif.

Integrasi dengan sistem HRIS, payroll, email perusahaan, atau kalender
eksternal dapat dipertimbangkan pada tahap berikutnya.

## 5. Pengguna dan Hak Akses

Sistem menggunakan Role-Based Access Control (RBAC). Setiap pengguna
hanya dapat melihat dan melakukan tindakan sesuai kewenangannya.

  -----------------------------------------------------------------------
  Peran                               Hak akses utama
  ----------------------------------- -----------------------------------
  Karyawan                            Melihat profil dan saldo sendiri,
                                      mengajukan cuti, melihat status dan
                                      riwayat, membatalkan permohonan
                                      sesuai aturan, melihat kalender
                                      yang diizinkan

  Atasan langsung                     Melihat permohonan bawahan,
                                      memeriksa jadwal tim, memberi
                                      rekomendasi/menyetujui/menolak
                                      sesuai alur, memberi catatan

  HRD                                 Memvalidasi administrasi, memeriksa
                                      saldo dan dokumen, memproses
                                      persetujuan akhir sesuai kebijakan,
                                      mengelola data cuti, melihat
                                      laporan

  Administrator sistem                Mengelola akun, role, struktur
                                      organisasi, konfigurasi teknis, dan
                                      parameter aplikasi

  Manajemen / pimpinan                Melihat dashboard ringkasan dan
                                      laporan sesuai hak akses; dapat
                                      diberi kewenangan persetujuan
                                      khusus jika ditetapkan perusahaan
  -----------------------------------------------------------------------

Catatan: HRD dan administrator sistem merupakan peran yang berbeda.
Administrator tidak otomatis berwenang menyetujui cuti. Kewenangan
persetujuan harus ditentukan melalui konfigurasi dan kebijakan
perusahaan.

## 6. Alur Bisnis Pengajuan Cuti

### 6.1 Alur standar

1.  Karyawan login ke aplikasi.
2.  Karyawan memeriksa saldo cuti dan kalender perusahaan.
3.  Karyawan mengisi form pengajuan, memilih jenis cuti, tanggal mulai,
    tanggal selesai, alasan, serta melampirkan dokumen jika diwajibkan.
4.  Sistem memeriksa kelengkapan data, rentang tanggal, hari kerja,
    saldo, dan benturan pengajuan.
5.  Jika validasi awal terpenuhi, permohonan dikirim kepada atasan
    langsung.
6.  Atasan memeriksa kebutuhan operasional dan jadwal anggota tim.
7.  Atasan memberikan keputusan: menyetujui/rekomendasi, menolak, atau
    meminta revisi sesuai konfigurasi.
8.  Permohonan diteruskan kepada HRD untuk validasi administratif dan
    pemeriksaan kebijakan.
9.  HRD melakukan persetujuan akhir atau pencatatan final sesuai alur
    resmi perusahaan.
10. Sistem mengubah status permohonan dan mengirim notifikasi kepada
    karyawan serta pihak terkait.
11. Jika disetujui final, saldo cuti diperbarui dan kalender cuti
    ditampilkan sesuai pengaturan privasi.
12. Seluruh tindakan, catatan, waktu, dan pelaku proses disimpan dalam
    audit trail.

### 6.2 Diagram alur

``` mermaid
flowchart TD
    A[Karyawan login] --> B[Periksa saldo dan kalender]
    B --> C[Isi form pengajuan cuti]
    C --> D{Validasi otomatis}
    D -- Tidak valid --> E[Tampilkan kesalahan untuk diperbaiki]
    E --> C
    D -- Valid --> F[Menunggu pemeriksaan atasan]
    F --> G{Keputusan atasan}
    G -- Ditolak --> H[Status ditolak dan notifikasi]
    G -- Perlu revisi --> I[Kembali ke karyawan]
    I --> C
    G -- Disetujui --> J[Validasi HRD]
    J --> K{Validasi HRD}
    K -- Ditolak --> H
    K -- Perlu revisi --> I
    K -- Disetujui --> L[Persetujuan final / pencatatan]
    L --> M[Saldo diperbarui]
    M --> N[Kalender dan riwayat diperbarui]
    N --> O[Notifikasi hasil]
```

### 6.3 Status permohonan

  Status            Keterangan
  ----------------- --------------------------------------------------
  Draft             Pengajuan belum dikirim
  Diajukan          Pengajuan berhasil dikirim
  Menunggu Atasan   Menunggu tindakan atasan langsung
  Revisi            Perlu perbaikan dari karyawan
  Ditolak Atasan    Ditolak oleh atasan
  Menunggu HRD      Menunggu validasi HRD
  Ditolak HRD       Ditolak oleh HRD
  Disetujui         Disetujui final sesuai alur perusahaan
  Dibatalkan        Pengajuan dibatalkan secara sah
  Selesai           Periode cuti telah berlalu dan transaksi ditutup

Status final harus memiliki definisi yang konsisten. Sistem tidak boleh
mengurangi saldo cuti hanya karena permohonan baru diajukan. Pengurangan
saldo dilakukan pada tahap yang ditetapkan kebijakan perusahaan, dengan
mekanisme pembatalan atau koreksi yang tercatat.

## 7. Kebutuhan Fungsional

### 7.1 Autentikasi dan akun

**FR-001 --- Login** - Pengguna masuk menggunakan akun yang terdaftar. -
Sistem memvalidasi kredensial. - Sistem menerapkan pembatasan percobaan
login dan sesi yang aman. - Pengguna dapat logout.

**FR-002 --- Reset kata sandi** - Pengguna dapat meminta reset melalui
mekanisme yang ditentukan perusahaan. - Token reset harus memiliki masa
berlaku dan hanya dapat digunakan sesuai ketentuan keamanan.

**FR-003 --- Manajemen pengguna** - HRD atau administrator yang
berwenang dapat membuat, mengubah, menonaktifkan, dan mengaktifkan
akun. - Akun terhubung dengan identitas karyawan, jabatan, unit kerja,
cabang, dan atasan langsung.

### 7.2 Dashboard

**FR-004 --- Dashboard karyawan** Menampilkan: - Total hak cuti
tahunan. - Cuti yang telah digunakan. - Sisa cuti. - Cuti yang sedang
menunggu persetujuan. - Pengajuan terakhir. - Jadwal cuti mendatang. -
Hari libur dan agenda perusahaan. - Notifikasi yang belum dibaca.

**FR-005 --- Dashboard atasan** Menampilkan: - Jumlah permohonan
menunggu tindakan. - Daftar permohonan terbaru. - Kalender
ketidakhadiran tim. - Ringkasan cuti tim. - Peringatan benturan jadwal
atau kekurangan personel jika data minimum tersedia.

**FR-006 --- Dashboard HRD** Menampilkan: - Total karyawan aktif. -
Permohonan menunggu validasi. - Permohonan disetujui, ditolak, dan
dibatalkan. - Rekap penggunaan cuti per periode. - Ringkasan per
cabang/unit kerja. - Peringatan data saldo atau dokumen yang perlu
diperiksa.

### 7.3 Saldo dan kebijakan cuti

**FR-007 --- Tampilan saldo** - Karyawan dapat melihat saldo cuti
miliknya. - Saldo menampilkan hak awal, penambahan, penggunaan,
penyesuaian, dan saldo tersedia. - Setiap perubahan saldo memiliki
sumber transaksi dan catatan.

**FR-008 --- Pengaturan jenis cuti** HRD dapat mengatur jenis cuti,
misalnya: - Cuti tahunan. - Cuti sakit. - Cuti melahirkan atau jenis
cuti keluarga yang berlaku. - Cuti khusus. - Cuti di luar tanggungan
perusahaan (jika berlaku).

Jenis cuti di atas merupakan contoh. Daftar final, hak, dokumen, dan
ketentuannya harus dikonfirmasi HRD.

**FR-009 --- Aturan perhitungan** - Sistem mendukung aturan kuota
tahunan, masa kerja, prorata, carry over, masa kedaluwarsa, dan batas
penggunaan jika kebijakan perusahaan memerlukannya. - Hari kerja dan
hari libur ditentukan berdasarkan kalender kerja yang dikonfigurasi. -
Sistem menghitung durasi cuti berdasarkan aturan jenis cuti. - HRD dapat
melakukan penyesuaian saldo dengan alasan dan jejak audit.

**FR-010 --- Ledger saldo** Setiap perubahan saldo dicatat sebagai
transaksi terpisah, bukan sekadar menimpa angka saldo. Catatan minimal
berisi karyawan, jenis transaksi, jumlah hari, tanggal transaksi,
referensi pengajuan, pelaku, dan alasan.

### 7.4 Form pengajuan cuti

**FR-011 --- Form pengajuan** Kolom yang tersedia: - Nama dan ID
karyawan (otomatis dari akun). - Jabatan, departemen, dan cabang
(otomatis). - Jenis cuti. - Tanggal mulai. - Tanggal selesai. - Jumlah
hari cuti (dihitung sistem). - Alasan atau keterangan. - Kontak selama
cuti (opsional atau sesuai kebijakan). - Penerima delegasi pekerjaan /
pengganti sementara (jika diperlukan). - Lampiran dokumen. - Pernyataan
bahwa data yang diisi benar.

**FR-012 --- Validasi otomatis** Sistem memeriksa: - Tanggal mulai tidak
melewati tanggal selesai. - Tanggal sesuai aturan pengajuan. - Saldo
mencukupi untuk jenis cuti yang menggunakan saldo. - Tidak terdapat
pengajuan aktif yang bertabrakan untuk karyawan yang sama. - Dokumen
wajib telah dilampirkan. - Batas minimum/maksimum durasi sesuai
konfigurasi. - Hari libur dan hari kerja dihitung sesuai kalender
perusahaan.

Sistem harus menampilkan alasan jika pengajuan tidak dapat dikirim.
Pengecualian hanya dapat dilakukan oleh pihak berwenang dan harus
dicatat.

**FR-013 --- Simpan draft** Karyawan dapat menyimpan pengajuan sebagai
draft sebelum dikirim.

**FR-014 --- Pembatalan** Karyawan dapat meminta pembatalan pengajuan.
Pembatalan yang sudah disetujui mengikuti persetujuan atau validasi
sesuai kebijakan. Saldo dan kalender harus dikoreksi secara konsisten.

### 7.5 Form validasi HRD

**FR-015 --- Pemeriksaan HRD** HRD dapat melihat: - Identitas dan unit
kerja karyawan. - Jenis dan periode cuti. - Perhitungan jumlah hari. -
Saldo sebelum dan setelah transaksi. - Catatan atasan. - Lampiran
pendukung. - Riwayat permohonan terkait.

**FR-016 --- Tindakan HRD** HRD dapat: - Menyetujui / memfinalisasi
sesuai kewenangan. - Menolak dengan alasan wajib. - Mengembalikan untuk
revisi dengan catatan. - Meminta dokumen tambahan. - Menambahkan catatan
internal yang tidak ditampilkan kepada karyawan, sesuai hak akses.

### 7.6 Form persetujuan atasan

**FR-017 --- Kotak masuk persetujuan** Atasan melihat permohonan dari
bawahan yang menjadi tanggung jawabnya.

**FR-018 --- Detail pemeriksaan** Atasan dapat melihat tanggal cuti,
jenis cuti, alasan yang diizinkan, kalender tim, dan informasi
operasional yang relevan.

**FR-019 --- Keputusan atasan** Atasan dapat
menyetujui/merekomendasikan, menolak dengan alasan, atau meminta revisi.
Keputusan harus disertai waktu dan identitas pemberi keputusan.

**FR-020 --- Delegasi persetujuan** Jika atasan tidak tersedia,
administrator/HRD yang berwenang dapat menetapkan pejabat pengganti
untuk periode tertentu. Delegasi harus memiliki tanggal berlaku,
cakupan, dan catatan audit.

### 7.7 Riwayat cuti

**FR-021 --- Riwayat pribadi** Karyawan dapat melihat daftar pengajuan
dengan filter: - Rentang tanggal. - Jenis cuti. - Status. - Tahun.

Detail riwayat menampilkan tanggal pengajuan, periode cuti, jumlah hari,
status, catatan keputusan yang boleh dilihat, dan alur persetujuan.

**FR-022 --- Riwayat administratif** HRD dapat melihat riwayat seluruh
karyawan sesuai kewenangannya, termasuk jejak perubahan dan pembatalan.

### 7.8 Kalender perusahaan

**FR-023 --- Tampilan kalender** Kalender menyediakan tampilan bulanan,
mingguan, dan daftar agenda.

**FR-024 --- Jenis informasi kalender** - Cuti karyawan yang telah
disetujui. - Hari libur nasional. - Hari libur perusahaan. - Agenda
perusahaan. - Jadwal kegiatan atau penutupan operasional. - Informasi
ketidakhadiran lain jika disetujui perusahaan.

**FR-025 --- Filter kalender** Pengguna dapat memfilter berdasarkan
cabang, unit kerja, jenis agenda, dan rentang tanggal sesuai hak akses.

**FR-026 --- Privasi kalender** - Kalender tim dapat menampilkan nama
dan periode cuti jika diizinkan kebijakan. - Alasan cuti, dokumen medis,
dan informasi sensitif tidak boleh ditampilkan secara umum. - Tampilan
untuk pengguna umum dapat menggunakan label "Tidak tersedia" atau
ringkasan jumlah karyawan yang cuti. - HRD memiliki akses lebih luas
sesuai kebutuhan tugas.

**FR-027 --- Manajemen agenda** HRD atau administrator kalender yang
ditunjuk dapat menambahkan, mengubah, dan menghapus agenda perusahaan.
Setiap perubahan penting dicatat.

### 7.9 Notifikasi

**FR-028 --- Notifikasi dalam aplikasi** Notifikasi dikirim saat: -
Pengajuan berhasil dikirim. - Atasan menerima permohonan. - Atasan
menyetujui, menolak, atau meminta revisi. - HRD menerima permohonan. -
HRD menyetujui, menolak, atau meminta revisi. - Saldo diperbarui. -
Pengajuan dibatalkan. - Agenda perusahaan diperbarui.

**FR-029 --- Kanal notifikasi** Versi awal minimal menggunakan
notifikasi dalam aplikasi. Email atau kanal lain dapat ditambahkan
setelah integrasi dan kebijakan komunikasi perusahaan ditetapkan.

**FR-030 --- Pengingat** Sistem dapat mengirim pengingat untuk
permohonan yang belum diproses setelah melewati batas waktu yang
dikonfigurasi.

### 7.10 Laporan

**FR-031 --- Laporan HRD** - Rekap cuti per karyawan. - Rekap cuti per
cabang/departemen. - Penggunaan cuti per bulan/tahun. - Daftar saldo
cuti. - Daftar permohonan berdasarkan status. - Riwayat pembatalan dan
penyesuaian. - Tren cuti dan ketidakhadiran.

**FR-032 --- Ekspor** Laporan dapat diekspor ke Excel/CSV dan PDF sesuai
kebutuhan. Ekspor harus mengikuti hak akses pengguna dan mencatat
aktivitas ekspor data sensitif.

## 8. Aturan Bisnis

1.  Setiap karyawan hanya dapat mengajukan cuti untuk dirinya sendiri,
    kecuali terdapat kewenangan khusus yang ditetapkan perusahaan.
2.  Atasan hanya dapat memproses permohonan karyawan dalam cakupan
    tanggung jawabnya.
3.  HRD melakukan validasi berdasarkan kebijakan cuti yang berlaku.
4.  Alur persetujuan harus dapat dikonfigurasi untuk mendukung perbedaan
    struktur organisasi atau jenis cuti.
5.  Pengajuan tidak otomatis mengurangi saldo sebelum mencapai tahap
    transaksi yang ditentukan.
6.  Pengajuan yang ditolak tidak mengurangi saldo cuti.
7.  Pengajuan yang dibatalkan harus mengembalikan saldo jika sebelumnya
    telah dipotong, dengan transaksi koreksi yang dapat ditelusuri.
8.  Perhitungan jumlah hari mengikuti kalender kerja dan kebijakan jenis
    cuti.
9.  Hari libur nasional dan hari libur perusahaan tidak dihitung sebagai
    hari cuti apabila kebijakan jenis cuti menyatakan demikian.
10. Cuti tanpa saldo atau di luar tanggungan perusahaan tidak boleh
    diperlakukan sebagai cuti tahunan.
11. Setiap penolakan wajib memiliki alasan.
12. Perubahan data cuti yang telah disetujui harus melalui mekanisme
    koreksi dan menyimpan nilai sebelum serta sesudah perubahan.
13. Data cuti historis tidak boleh dihapus secara sembarangan.
14. Sistem harus mendukung konfigurasi kebijakan per kelompok karyawan
    apabila perusahaan menerapkan aturan berbeda.
15. Ketentuan cuti final wajib mengikuti peraturan ketenagakerjaan yang
    berlaku dan kebijakan resmi PT HPI. Sistem bukan pengganti penetapan
    kebijakan HRD.

## 9. Struktur Halaman dan Navigasi

### 9.1 Navigasi karyawan

-   Dashboard
-   Ajukan Cuti
-   Saldo Cuti
-   Riwayat Cuti
-   Kalender Perusahaan
-   Notifikasi
-   Profil Saya
-   Bantuan / Panduan
-   Logout

### 9.2 Navigasi atasan

-   Dashboard Atasan
-   Persetujuan Menunggu
-   Riwayat Persetujuan
-   Kalender Tim
-   Data Tim (sesuai hak akses)
-   Notifikasi
-   Profil
-   Logout

### 9.3 Navigasi HRD

-   Dashboard HRD
-   Validasi Cuti
-   Semua Pengajuan
-   Data Karyawan
-   Saldo dan Hak Cuti
-   Jenis dan Kebijakan Cuti
-   Kalender Perusahaan
-   Laporan
-   Audit Log
-   Pengaturan
-   Logout

### 9.4 Navigasi administrator

-   Dashboard Sistem
-   Manajemen Pengguna
-   Role dan Hak Akses
-   Struktur Organisasi
-   Konfigurasi Sistem
-   Pengaturan Notifikasi
-   Audit Log
-   Logout

## 10. Rancangan Dashboard

### Dashboard karyawan

Bagian atas: - Sapaan dan identitas singkat. - Status akun dan unit
kerja.

Kartu ringkasan: - Hak cuti. - Cuti terpakai. - Sisa cuti. - Pengajuan
menunggu.

Bagian utama: - Tombol "Ajukan Cuti". - Daftar pengajuan terbaru. -
Kalender mini. - Agenda dan hari libur terdekat. - Notifikasi terbaru.

### Dashboard atasan

-   Jumlah permohonan yang perlu ditindaklanjuti.
-   Daftar permohonan berdasarkan tanggal masuk.
-   Kalender tim.
-   Ringkasan jadwal cuti mendatang.
-   Peringatan potensi kekosongan personel jika aturan minimum personel
    dikonfigurasi.

### Dashboard HRD

-   Statistik pengajuan berdasarkan status.
-   Grafik penggunaan cuti per bulan.
-   Rekap per cabang/unit kerja.
-   Daftar antrean validasi.
-   Peringatan saldo tidak wajar atau data karyawan belum lengkap.
-   Akses cepat ke laporan dan pengaturan.

## 11. Kebutuhan Data dan Model Database Awal

Rancangan berikut merupakan model konseptual yang dapat disesuaikan saat
desain teknis.

  -----------------------------------------------------------------------
  Tabel                   Kolom penting           Kegunaan
  ----------------------- ----------------------- -----------------------
  users                   id, employee_id, email, Akun login
                          password_hash, role_id, 
                          is_active               

  employees               id, employee_number,    Data karyawan
                          name, position,         
                          department_id,          
                          branch_id,              
                          supervisor_id,          
                          join_date,              
                          employment_status       

  roles                   id, role_name           Peran pengguna

  permissions             id, permission_key,     Daftar hak akses
                          description             

  role_permissions        role_id, permission_id  Relasi role dan hak
                                                  akses

  departments             id, name, branch_id     Struktur departemen

  branches                id, name, address       Data cabang

  leave_types             id, name, code,         Jenis cuti
                          balance_based,          
                          attachment_required,    
                          rules                   

  leave_policies          id, leave_type_id,      Kebijakan cuti
                          employee_group,         
                          annual_quota,           
                          carry_over_rule,        
                          effective_date          

  leave_balances          id, employee_id,        Ringkasan saldo
                          leave_type_id, year,    
                          opening_balance,        
                          current_balance         

  leave_transactions      id, employee_id,        Buku transaksi saldo
                          leave_type_id,          
                          transaction_type,       
                          amount, reference_id,   
                          reason, created_by      

  leave_requests          id, employee_id,        Pengajuan cuti
                          leave_type_id,          
                          start_date, end_date,   
                          requested_days, reason, 
                          status, submitted_at    

  leave_attachments       id, leave_request_id,   Dokumen pendukung
                          file_path, file_type,   
                          uploaded_by             

  approval_steps          id, leave_request_id,   Tahapan persetujuan
                          approver_id,            
                          step_order, decision,   
                          note, decided_at        

  company_calendar        id, title, event_type,  Agenda dan hari libur
                          start_date, end_date,   
                          branch_id, visibility,  
                          created_by              

  notifications           id, user_id, title,     Notifikasi
                          message, read_at,       
                          created_at              

  audit_logs              id, actor_id, action,   Jejak aktivitas
                          entity_type, entity_id, 
                          old_value, new_value,   
                          created_at              

  delegation_rules        id, delegator_id,       Delegasi persetujuan
                          delegate_id,            
                          start_date, end_date,   
                          scope, is_active        
  -----------------------------------------------------------------------

### Prinsip data

-   Gunakan ID unik untuk setiap entitas.
-   Simpan tanggal dan waktu secara konsisten; tampilkan zona waktu
    Asia/Jakarta.
-   Simpan saldo melalui transaksi agar riwayat perubahan dapat diaudit.
-   Terapkan foreign key dan indeks pada kolom pencarian yang sering
    digunakan.
-   Gunakan soft delete atau status nonaktif untuk data yang harus
    dipertahankan.
-   Dokumen pendukung disimpan pada penyimpanan yang terlindungi, bukan
    folder publik.
-   Jangan menyimpan kata sandi dalam bentuk teks biasa.

## 12. Kebutuhan Non-Fungsional

### 12.1 Keamanan

-   Menggunakan HTTPS.
-   Kata sandi disimpan dengan algoritma hashing yang aman.
-   Otorisasi diperiksa pada sisi server untuk setiap endpoint dan data.
-   Menerapkan perlindungan terhadap SQL injection, XSS, CSRF, dan
    serangan umum lainnya.
-   Membatasi akses dokumen berdasarkan role dan kepemilikan.
-   Menerapkan timeout sesi dan logout yang aman.
-   Menyimpan audit log untuk login penting, perubahan saldo,
    persetujuan, penolakan, perubahan role, dan ekspor.
-   Tidak menampilkan alasan medis atau dokumen sensitif pada kalender
    umum.
-   Menyediakan backup berkala dan prosedur pemulihan data.

### 12.2 Kinerja

-   Halaman utama ditargetkan dapat dimuat dalam waktu sekitar 3 detik
    pada koneksi kantor yang memadai.
-   Daftar data menggunakan pagination dan filter server-side.
-   Laporan berukuran besar diproses secara efisien.
-   Sistem harus mendukung pertumbuhan jumlah karyawan dan cabang.

### 12.3 Kemudahan penggunaan

-   Antarmuka sederhana, profesional, konsisten, dan mudah dipahami.
-   Bahasa utama menggunakan Bahasa Indonesia.
-   Form memiliki petunjuk, validasi, dan pesan kesalahan yang jelas.
-   Desain responsif untuk desktop, tablet, dan ponsel.
-   Status permohonan menggunakan label yang konsisten dan mudah
    dibedakan.

### 12.4 Ketersediaan dan pemulihan

-   Sistem dapat diakses melalui jaringan internet atau jaringan
    internal sesuai keputusan perusahaan.
-   Backup database dilakukan terjadwal.
-   Prosedur pemulihan dan penanggung jawab operasional ditentukan
    sebelum produksi.
-   Perubahan sistem dilakukan melalui lingkungan pengembangan,
    pengujian, dan produksi yang terpisah.

### 12.5 Privasi dan kepatuhan

-   Data karyawan diproses sesuai kebijakan perusahaan dan peraturan
    perlindungan data pribadi yang berlaku.
-   Akses data dibatasi berdasarkan kebutuhan pekerjaan.
-   Masa retensi data dan prosedur penghapusan ditetapkan HRD bersama
    pihak terkait.
-   Dokumen pendukung cuti tidak boleh dapat diakses melalui tautan
    publik tanpa otorisasi.

## 13. Rekomendasi Teknologi

Teknologi final perlu disesuaikan dengan infrastruktur, kemampuan tim
pengembang, dan standar TI PT HPI. Rekomendasi awal:

  -----------------------------------------------------------------------
  Lapisan                             Rekomendasi
  ----------------------------------- -----------------------------------
  Frontend                            React / Next.js atau Vue

  UI                                  Tailwind CSS dengan komponen desain
                                      konsisten

  Backend                             Laravel (PHP) atau Node.js/NestJS

  Database                            PostgreSQL atau MySQL

  Kalender                            FullCalendar atau komponen kalender
                                      sejenis

  Autentikasi                         Session aman atau token dengan
                                      refresh dan kontrol sesi

  Penyimpanan file                    Private object storage atau
                                      penyimpanan server dengan akses
                                      terkontrol

  Notifikasi                          In-app; email sebagai integrasi
                                      lanjutan

  Deployment                          Server perusahaan atau cloud yang
                                      disetujui TI

  Version control                     Git
  -----------------------------------------------------------------------

Untuk implementasi awal yang cepat dan mudah dipelihara oleh tim web
internal, Laravel + PostgreSQL/MySQL + Blade atau React dapat menjadi
pilihan. Pemilihan teknologi final harus mempertimbangkan standar
keamanan dan infrastruktur perusahaan.

## 14. Kriteria Penerimaan (Acceptance Criteria)

  -----------------------------------------------------------------------
  ID                      Skenario                Kriteria diterima
  ----------------------- ----------------------- -----------------------
  AC-01                   Karyawan login          Pengguna masuk dan
                                                  diarahkan ke dashboard
                                                  sesuai role

  AC-02                   Melihat saldo           Saldo dan rincian
                                                  transaksi ditampilkan
                                                  untuk karyawan yang
                                                  benar

  AC-03                   Mengajukan cuti         Form tervalidasi dan
                                                  pengajuan memperoleh
                                                  nomor/referensi

  AC-04                   Saldo tidak cukup       Sistem memberi pesan
                                                  dan mencegah pengajuan
                                                  jika aturan melarang

  AC-05                   Tanggal bertabrakan     Sistem mendeteksi
                                                  benturan pengajuan
                                                  aktif

  AC-06                   Atasan memproses        Hanya atasan berwenang
                                                  dapat memberi keputusan

  AC-07                   HRD memvalidasi         HRD dapat menyetujui,
                                                  menolak, atau meminta
                                                  revisi sesuai hak akses

  AC-08                   Penolakan               Alasan penolakan
                                                  tersimpan dan dapat
                                                  dilihat pihak yang
                                                  berhak

  AC-09                   Persetujuan final       Status, saldo, riwayat,
                                                  dan kalender diperbarui
                                                  konsisten

  AC-10                   Pembatalan              Pembatalan mengikuti
                                                  alur dan koreksi saldo
                                                  tercatat

  AC-11                   Kalender                Pengguna melihat agenda
                                                  sesuai hak akses dan
                                                  filter

  AC-12                   Notifikasi              Pihak terkait menerima
                                                  notifikasi untuk
                                                  perubahan status

  AC-13                   Laporan                 HRD dapat memfilter dan
                                                  mengekspor data sesuai
                                                  kewenangan

  AC-14                   Audit log               Tindakan penting
                                                  memiliki pelaku, waktu,
                                                  dan detail perubahan

  AC-15                   Responsif               Form dan dashboard
                                                  dapat digunakan pada
                                                  layar ponsel
  -----------------------------------------------------------------------

## 15. Skenario Pengujian Utama

1.  Login dengan akun valid dan tidak valid.
2.  Pengguna mencoba membuka halaman yang bukan kewenangannya.
3.  Karyawan mengajukan cuti dengan data lengkap.
4.  Karyawan mengajukan cuti dengan tanggal tidak valid.
5.  Karyawan mengajukan cuti melebihi saldo.
6.  Pengajuan bertabrakan dengan pengajuan lain.
7.  Atasan menyetujui, menolak, dan meminta revisi.
8.  HRD menyetujui, menolak, dan meminta dokumen tambahan.
9.  Saldo berubah setelah persetujuan final.
10. Saldo dikembalikan melalui pembatalan yang sah.
11. Kalender hanya menampilkan informasi yang boleh diakses.
12. Pengguna mencoba mengakses lampiran milik pengguna lain.
13. Filter dan ekspor laporan menghasilkan data sesuai periode.
14. Audit log merekam perubahan saldo dan keputusan persetujuan.
15. Tampilan diuji pada desktop dan ponsel.

## 16. Prioritas Pengembangan

### MVP --- Versi 1

Fokus pada proses cuti inti: - Login dan role pengguna. - Data karyawan
dasar. - Saldo cuti dan jenis cuti. - Form pengajuan. - Persetujuan
atasan. - Validasi dan persetujuan HRD. - Riwayat cuti. - Kalender cuti
sederhana. - Notifikasi dalam aplikasi. - Audit log dasar.

### Versi 1.1 --- Penyempurnaan operasional

-   Kalender perusahaan dengan filter cabang/departemen.
-   Pengaturan hari libur.
-   Lampiran dokumen dengan kontrol akses.
-   Laporan dan ekspor.
-   Delegasi persetujuan.
-   Pengingat permohonan tertunda.
-   Penyesuaian saldo dengan persetujuan dan audit.

### Versi 2 --- Pengembangan lanjutan

-   Integrasi email perusahaan.
-   Integrasi sistem absensi atau HRIS jika tersedia.
-   Single Sign-On (SSO).
-   Analitik tren cuti dan perencanaan kebutuhan personel.
-   Pengaturan alur persetujuan berbeda per cabang atau jenis cuti.
-   Pusat pengumuman dan agenda internal.
-   Aplikasi mobile khusus jika diperlukan.

## 17. Risiko dan Mitigasi

  -----------------------------------------------------------------------
  Risiko                  Dampak                  Mitigasi
  ----------------------- ----------------------- -----------------------
  Kebijakan cuti belum    Perhitungan saldo tidak HRD menetapkan matriks
  terdokumentasi          konsisten               kebijakan sebelum
                                                  konfigurasi

  Struktur atasan tidak   Pengajuan salah tujuan  Sinkronisasi data
  akurat                                          organisasi dan validasi
                                                  berkala

  Pengguna tidak terbiasa Adopsi rendah           Sosialisasi, panduan
  dengan sistem                                   singkat, dan pelatihan

  Kebocoran dokumen       Risiko privasi          Penyimpanan privat,
  sensitif                                        otorisasi server, dan
                                                  audit akses

  Kesalahan perhitungan   Saldo tidak akurat      Uji aturan kalender dan
  hari cuti                                       skenario batas tanggal

  Persetujuan tertunda    Proses cuti terlambat   Notifikasi, pengingat,
                                                  dan delegasi

  Data lama tidak lengkap Riwayat tidak utuh      Proses migrasi dan
                                                  rekonsiliasi bersama
                                                  HRD

  Gangguan server atau    Aplikasi tidak dapat    Backup, monitoring, dan
  jaringan                digunakan               prosedur pemulihan
  -----------------------------------------------------------------------

## 18. Asumsi dan Hal yang Perlu Dikonfirmasi

Sebelum pengembangan, PT HPI perlu menetapkan keputusan berikut:

1.  Apakah kuota cuti tahunan sama untuk seluruh karyawan atau berbeda
    berdasarkan masa kerja/status?
2.  Apakah cuti dihitung berdasarkan hari kalender atau hari kerja?
3.  Apakah hari Sabtu merupakan hari kerja untuk seluruh cabang atau
    terdapat perbedaan?
4.  Bagaimana aturan carry over dan masa kedaluwarsa saldo cuti?
5.  Apakah urutan persetujuan selalu Atasan → HRD, atau terdapat jenis
    cuti yang memerlukan persetujuan tambahan?
6.  Siapa pejabat pengganti ketika atasan tidak tersedia?
7.  Apakah HRD menjadi pemberi persetujuan akhir atau hanya validator
    administratif untuk jenis cuti tertentu?
8.  Apakah pengajuan cuti mendadak diperbolehkan dan bagaimana proses
    susulannya?
9.  Dokumen apa yang wajib dilampirkan untuk setiap jenis cuti?
10. Apakah kalender menampilkan nama karyawan, atau hanya informasi
    ketersediaan dan jumlah karyawan yang cuti?
11. Apakah data historis cuti perlu dimigrasikan ke sistem?
12. Apakah sistem diakses melalui internet, VPN, atau jaringan internal
    perusahaan?
13. Apakah notifikasi menggunakan email perusahaan, WhatsApp resmi, atau
    cukup notifikasi dalam aplikasi?
14. Berapa lama data pengajuan dan dokumen pendukung harus disimpan?

Keputusan atas pertanyaan tersebut menjadi dasar konfigurasi aturan
bisnis dan desain database final.

## 19. Deliverables Pengembangan

1.  Dokumen kebutuhan produk (PRD) yang telah disetujui.
2.  User flow dan diagram proses persetujuan.
3.  Wireframe dan desain UI/UX.
4.  Desain database dan dokumentasi API.
5.  Aplikasi web responsif.
6.  Modul autentikasi dan hak akses.
7.  Modul pengajuan, validasi, persetujuan, saldo, riwayat, dan
    kalender.
8.  Modul notifikasi dan laporan.
9.  Test case dan hasil pengujian.
10. Panduan pengguna untuk karyawan, atasan, HRD, dan administrator.
11. Dokumentasi instalasi, backup, dan pemeliharaan.

## 20. Kesimpulan

HPI Leave Management System dirancang sebagai platform terpusat untuk
meningkatkan efektivitas pengelolaan cuti di PT Hutama Perdagangan
Indonesia. Sistem tidak hanya menyediakan form pengajuan, tetapi juga
mengintegrasikan saldo cuti, alur validasi dan persetujuan, kalender
perusahaan, notifikasi, riwayat, laporan, serta audit aktivitas.

Keberhasilan implementasi sangat bergantung pada kejelasan kebijakan
cuti, ketepatan struktur organisasi, pembagian kewenangan, perlindungan
data karyawan, dan keterlibatan HRD serta manajemen sejak tahap
analisis. Setelah aturan tersebut disepakati, PRD ini dapat digunakan
sebagai acuan untuk desain UI/UX, pengembangan, dan pengujian aplikasi.
