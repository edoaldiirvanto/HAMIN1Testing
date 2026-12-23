---
name: hpi-leave-design
description: Sistem desain HPI Leave Management System (PT Hutama Perdagangan Indonesia). Gunakan setiap kali membuat, mengubah, atau mereview UI/layar/komponen untuk aplikasi cuti HPI (portal Karyawan, Atasan, HRD, Admin), termasuk dashboard, formulir, tabel, kalender, atau modal, meskipun permintaan tidak menyebut "desain" atau "design system".
---

# HPI Leave Design Skill

Aplikasi internal pengelolaan cuti. Karakter: korporat, tenang, padat informasi, mudah dipindai. Satu warna biru dominan, permukaan putih di atas latar lavender sangat muda, warna lain hanya untuk makna (status, peringatan, keputusan).

**Stack acuan:** HTML + Tailwind CSS (plugin `forms`, `container-queries`), Material Symbols Outlined. Bahasa UI: **Indonesia** (`<html lang="id">`).

## 1. Cara pakai

1. Tentukan peran pengguna (bagian 7), lalu pakai sidebar peran tersebut.
2. Susun halaman dari shell (bagian 4) dan komponen (bagian 5).
3. Ambil warna hanya dari token. Jangan menulis hex baru di markup.
4. Periksa checklist (bagian 9) sebelum selesai.

## 2. Token

### Warna inti
| Token | Hex | Pakai untuk |
|---|---|---|
| `deep-blue` / `light-primary-container` | `#1E40AF` | Sidebar, tombol utama, tab aktif |
| `light-primary` | `#00288E` | Hover tombol utama, link |
| `soft-blue` | `#DBEAFE` | Teks menu sidebar non-aktif, highlight |
| `light-surface-container-low` | `#F4F2FC` | Latar halaman, header tabel |
| `light-surface-container-lowest` | `#FFFFFF` | Kartu, input, modal |
| `light-surface-container-high` | `#E8E7F1` | Badge netral, chip ID |
| `light-on-surface` | `#1A1B22` | Teks utama |
| `light-on-surface-variant` | `#444653` | Teks sekunder, label |
| `light-outline` | `#757684` | Border tombol sekunder |
| `light-outline-variant` | `#C4C5D5` | Border input; kartu memakai opasitas `/60` |

### Warna semantik
| Makna | Solid | Container / teks |
|---|---|---|
| Sukses | `success #15803D` | `#DCFCE7` / `#14532D` |
| Peringatan | `warning #B45309` | `#FEF3C7` / `#78350F` |
| Error | `light-error #BA1A1A` | `#FFDAD6` / `#93000A` |
| Info (`blue`) | | `#DBEAFE` / `#1E40AF` |
| Ungu (`purple`) | | `#F3E8FF` / `#6B21A8` |
| Oranye (`orange`) | | `#FFEDD5` / `#9A3412` |
| Teal (`teal`) | | `#CCFBF1` / `#115E59` |
| Indigo (`indigo`) | `#4338CA` | `#E0E7FF` / `#312E81` |

Nama class: `bg-success-container text-on-success-container`, dan seterusnya. Khusus error: `bg-light-error-container text-light-on-error-container`.

### Tipografi
- **Alata** (`font-headline`): judul halaman, angka statistik, judul panel.
- **Instrument Sans** 400/500/600 (`font-title`, `font-body`, `font-label`): semua teks lain.
- **Source Code Pro** 500 (`font-mono`): ID pengajuan (`CUTI-2026-0492`), ID karyawan, kunci izin.

| Class | Ukuran/tinggi baris | Bobot |
|---|---|---|
| `text-headline-lg` | 28/36 | 400 |
| `text-headline-md` | 22/28 | 400 |
| `text-title-lg` | 18/26 | 600 |
| `text-title-md` | 16/24 | 600 |
| `text-body-md` | 14/20 | 400 |
| `text-label-lg` | 14/20 | 600 |
| `text-label-md` | 13/18 | 500 |
| `text-label-sm` | 12/16 | 500 |
| `text-mono-sm` | 12/16 | 500 |

Angka, tanggal, dan saldo memakai `tabular-nums`.

### Bentuk, jarak, gerak
- Radius: `rounded-sm` 4px (checkbox), `rounded` 8px (tombol, input), `rounded-md` 12px (kotak ikon), `rounded-lg` 16px (kartu, modal), `rounded-full` (badge, avatar, toggle).
- Jarak `gutter-*`: xs 4, sm 8, md 16, lg 24, xl 32px.
- Bayangan: `shadow-sm` untuk kartu, `shadow-lg` untuk modal, `shadow-2xl` hanya kartu login.
- Transisi: 150ms `ease-out` untuk perubahan state; 250ms `cubic-bezier(0.2,0,0,1)` untuk permukaan yang muncul.

## 3. Konfigurasi awal

```html
<link href="https://fonts.googleapis.com/css2?family=Alata&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@500&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet">
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script>
const c = (bg, fg) => ({ bg, fg });
const pairs = {
  success: c('#DCFCE7','#14532D'), warning: c('#FEF3C7','#78350F'), indigo: c('#E0E7FF','#312E81'),
  blue: c('#DBEAFE','#1E40AF'), purple: c('#F3E8FF','#6B21A8'), orange: c('#FFEDD5','#9A3412'),
  teal: c('#CCFBF1','#115E59')
};
const colors = {
  'deep-blue':'#1E40AF', 'soft-blue':'#DBEAFE',
  success:'#15803D', 'on-success':'#FFFFFF', warning:'#B45309', 'on-warning':'#FFFFFF', indigo:'#4338CA',
  'light-primary':'#00288E', 'light-primary-container':'#1E40AF', 'light-on-primary-container':'#FFFFFF',
  'light-surface':'#FBF8FF', 'light-surface-container-lowest':'#FFFFFF',
  'light-surface-container-low':'#F4F2FC', 'light-surface-container-high':'#E8E7F1',
  'light-on-surface':'#1A1B22', 'light-on-surface-variant':'#444653',
  'light-outline':'#757684', 'light-outline-variant':'#C4C5D5',
  'light-error':'#BA1A1A', 'light-error-container':'#FFDAD6', 'light-on-error-container':'#93000A'
};
for (const [k, v] of Object.entries(pairs)) {
  colors[`${k}-container`] = v.bg;
  colors[`on-${k}-container`] = v.fg;
}
const type = (size, line, weight) => [size, { lineHeight: line, fontWeight: weight }];
tailwind.config = { theme: { extend: {
  colors,
  borderRadius: { sm:'4px', DEFAULT:'8px', md:'12px', lg:'16px', xl:'24px' },
  spacing: { 'gutter-xs':'4px', 'gutter-sm':'8px', 'gutter-md':'16px', 'gutter-lg':'24px', 'gutter-xl':'32px' },
  fontFamily: {
    headline:['Alata','sans-serif'], title:['"Instrument Sans"','sans-serif'],
    body:['"Instrument Sans"','sans-serif'], label:['"Instrument Sans"','sans-serif'],
    mono:['"Source Code Pro"','monospace']
  },
  fontSize: {
    'headline-lg':type('28px','36px','400'), 'headline-md':type('22px','28px','400'),
    'title-lg':type('18px','26px','600'), 'title-md':type('16px','24px','600'),
    'body-md':type('14px','20px','400'), 'label-lg':type('14px','20px','600'),
    'label-md':type('13px','18px','500'), 'label-sm':type('12px','16px','500'),
    'mono-sm':type('12px','16px','500')
  },
  transitionDuration: { 'state-change':'150ms' }
}}};
</script>
```

## 4. Layout

```html
<body class="bg-light-surface-container-low text-light-on-surface antialiased font-body">
<div class="min-h-screen flex flex-col lg:flex-row">
  <header class="lg:hidden sticky top-0 z-30 bg-deep-blue text-white px-gutter-md py-3"><!-- logo + tombol menu --></header>
  <aside class="hidden lg:flex lg:w-64 lg:shrink-0 flex-col justify-between bg-deep-blue text-white p-gutter-lg"><!-- brand, nav, Keluar --></aside>
  <main class="flex-1 min-w-0 p-gutter-md sm:p-gutter-lg lg:p-gutter-xl">
    <div class="max-w-6xl flex flex-col gap-gutter-lg"><!-- header halaman, konten --></div>
  </main>
</div>
</body>
```

- **Header halaman:** `h1` `font-headline text-headline-lg`, subjudul `text-body-md text-light-on-surface-variant`, aksi di kanan. Halaman detail diberi link "← Kembali ke …" di atas judul.
- **Grid:** `grid-cols-1` di mobile, `lg:grid-cols-12` untuk konten + panel samping (8/4 atau 7/5). Kartu statistik 4 kolom.
- **Urutan dashboard:** sapaan/judul → banner tindakan → statistik → konten utama + panel samping.
- **Login:** tanpa sidebar; latar `bg-gradient-to-br from-deep-blue to-soft-blue`, kartu `max-w-md` di tengah, footer hak cipta.

## 5. Komponen

### Sidebar
Brand: kotak `w-10 h-10 rounded-md bg-white/15` berisi logo "H", teks "HPI Leave" + "Portal {Peran}" (`text-soft-blue`). Ikon 20px.
- Aktif: `bg-white/15 text-white text-label-lg rounded px-3 py-2.5` + `aria-current="page"`
- Non-aktif: `text-soft-blue text-label-md hover:bg-white/10 hover:text-white`
- Penghitung notifikasi berupa pill kecil di kanan. "Keluar" di dasar, dipisah garis.

### Tombol
Dasar: `inline-flex items-center justify-center gap-gutter-xs rounded font-label focus-visible:outline-none focus-visible:ring-2`.

| Varian | Class |
|---|---|
| Primer | `bg-deep-blue text-white text-label-lg px-gutter-lg py-3 hover:bg-light-primary` |
| Sekunder | `bg-white border border-light-outline text-light-on-surface text-label-lg px-gutter-lg py-3` |
| Setuju / Kirim | `bg-success text-on-success text-label-lg px-5 py-2.5` |
| Revisi | `border border-warning bg-warning-container/30 text-on-warning-container` |
| Tolak | `border border-light-error text-light-error hover:bg-light-error-container/40` |
| Aksi baris | `px-2.5 py-1 border border-light-outline-variant text-label-sm` |
| Ikon | `w-8 h-8` atau `w-9 h-9`, wajib `aria-label` |

Satu tombol primer per area. Disabled: `opacity-50 cursor-not-allowed`.

### Kartu
`bg-white rounded-lg border border-light-outline-variant/60 shadow-sm p-gutter-md sm:p-gutter-lg`
- **Statistik:** label `text-label-md` sekunder, angka `font-headline text-headline-md` ("12 hari"), kotak ikon `w-11 h-11 rounded-md` berwarna container di kanan.
- **Judul panel:** `font-headline text-headline-md` di dashboard; `font-title text-title-lg` di formulir, detail, dan modal.

### Form
- Label di atas: `text-label-md`.
- Input/select: `w-full rounded border border-light-outline-variant bg-white px-3 py-2 text-body-md focus:border-deep-blue focus:ring-2 focus:ring-deep-blue/20`.
- Error inline: kotak `light-error-container` + ikon + kalimat yang menjelaskan cara memperbaiki.
- Nilai terhitung otomatis (jumlah hari kerja): kotak `blue-container` hanya-baca.
- Upload: area `border-2 border-dashed rounded-md`, sebutkan format dan ukuran maksimal; daftar berkas dengan tombol hapus.
- Toggle: `h-6 w-11 rounded-full`, aktif `bg-deep-blue`, `role="switch"`.

### Tabel
Bungkus dengan `overflow-x-auto` di dalam kartu. Header: `bg-light-surface-container-low text-label-sm uppercase tracking-wide text-light-on-surface-variant px-4 py-3`. Sel: `px-4 py-3.5 text-body-md`, garis pemisah tipis, hover lembut. ID memakai `font-mono` biru. Angka rata kanan atau tengah secara konsisten. Paginasi di bawah: "Menampilkan 1–8 dari 24".

### Filter dan tab
Filter berada dalam kartu di atas tabel, tiap kontrol berlabel. Tab berupa segmented control dalam kartu `p-1.5`; aktif `bg-deep-blue text-white`, dengan `aria-pressed`.

### Banner
`rounded-lg p-gutter-md` berlatar container dengan border warna senada, ikon, judul, penjelasan, dan satu aksi. Kuning = perlu tindakan, merah = risiko/anomali, biru = informasi audit.

### Modal
Overlay `fixed inset-0 z-50 bg-light-on-surface/50`, panel `max-w-md bg-white rounded-lg p-gutter-lg shadow-lg`. Judul `text-title-lg`, tombol tutup, `role="dialog" aria-modal="true" aria-labelledby`.

### Pola lain
- **Stepper persetujuan:** Diajukan → Atasan → HRD. Selesai = centang hijau; tahap kini = ikon biru + "(Tahap Saat Ini)".
- **Lini masa:** titik warna, pelaku, waktu, catatan.
- **Avatar:** inisial dua huruf dalam lingkaran berwarna container.
- **Kalender:** `grid-cols-7`, mulai Senin, header Sab/Min merah, hari ini lingkaran biru, event berupa chip `rounded`, legenda di bawah.
- **Grafik:** batang biru muda dengan puncak `deep-blue`; garis `deep-blue` dengan area tipis; nilai ditulis di atas titik.

## 6. Status dan warna (wajib konsisten)

Badge: `rounded-full px-2.5 py-0.5 text-label-sm`, selalu berisi teks (warna bukan satu-satunya penanda).

| Status | Warna |
|---|---|
| Diajukan | blue |
| Menunggu Atasan | warning |
| Menunggu HRD | purple |
| Revisi | orange |
| Disetujui, Aktif | success |
| Ditolak (Atasan/HRD) | error |
| Selesai | teal |
| Dibatalkan, Nonaktif | netral (`surface-container-high`) |

- **Transaksi saldo:** Penambahan = success, Pengurangan = error, Penyesuaian = warning.
- **Event kalender:** Cuti = blue, Libur Nasional = error, Libur Perusahaan = purple, Agenda = success, Penutupan Operasional = netral.

## 7. Peran dan navigasi

| Peran | Menu (ikon Material Symbols) |
|---|---|
| Karyawan | Dashboard `dashboard`, Ajukan Cuti `add_circle`, Saldo Cuti `account_balance_wallet`, Riwayat Cuti `history`, Kalender Perusahaan `calendar_month`, Notifikasi `notifications`, Profil Saya `person`, Bantuan `help` |
| Atasan | Dashboard Atasan `dashboard`, Persetujuan Menunggu `pending_actions`, Riwayat Persetujuan `fact_check`, Kalender Tim `calendar_month`, Data Tim `groups`, Notifikasi `notifications`, Profil `person` |
| HRD | Dashboard HRD `dashboard`, Validasi Cuti `verified`, Semua Pengajuan `list_alt`, Data Karyawan `badge`, Saldo dan Hak Cuti `account_balance_wallet`, Jenis dan Kebijakan Cuti `policy`, Kalender Perusahaan `calendar_month`, Laporan `analytics`, Audit Log `history`, Pengaturan `settings` |
| Admin | Dashboard Sistem `monitoring`, Manajemen Pengguna `manage_accounts`, Audit Log `history`, Keamanan & Sesi `shield_lock`, Backup & Pemeliharaan `cloud_done`, Pengaturan Sistem `settings` |

## 8. Konten dan aturan domain

- Sapaan: "Selamat pagi, {Nama}". Tombol berupa kata kerja: "Kirim Pengajuan", "Simpan Draft", "Setujui & Finalisasi".
- Format tanggal: `12 Mar 2022`, rentang `01–03 Jan 2027`, waktu `14.20 WIB`. Durasi: "3 hari kerja".
- Kalender tim dan perusahaan hanya menampilkan nama dan tanggal. **Alasan cuti tidak ditampilkan** demi privasi.
- Catatan internal HRD tidak ditampilkan ke karyawan.
- Administrator tidak otomatis berwenang menyetujui cuti.
- Perubahan saldo dicatat sebagai transaksi terpisah; aktivitas ekspor data sensitif tercatat di Audit Log.
- Sebelum keputusan, tampilkan dampaknya: simulasi saldo sebelum/sesudah dan ketersediaan tim.

## 9. Checklist

- [ ] Sidebar sesuai peran, satu item aktif, header mobile berfungsi.
- [ ] Hanya token warna dan skala tipografi di atas.
- [ ] Badge sesuai bagian 6.
- [ ] Input berlabel, tombol ikon ber-`aria-label`, ikon dekoratif `aria-hidden`.
- [ ] Fokus keyboard terlihat.
- [ ] Tabel tidak membuat halaman bergeser horizontal di mobile.
- [ ] Ada state kosong, error, dan sukses (belum banyak dicontohkan di mockup; buat dengan pola kartu dan banner).
- [ ] Hanya mode terang. Token gelap ada di mockup asli tetapi belum dipakai.
