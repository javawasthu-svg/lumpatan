# Laporan regresi situs publik

PASS berarti pengujian tertentu berhasil. FAIL berarti asersi gagal. BLOCKED berarti ada prasyarat eksternal yang menghalangi. NOT VERIFIED berarti jalur belum dibuktikan. Hasil komponen terisolasi dipisahkan dari pengujian layanan sesungguhnya.

| Area | Status | Bukti |
|---|---|---|
| npm run typecheck | PASS | Exit 0 pada awal dan akhir |
| ESLint file perubahan TSX dan tes baru | PASS | Exit 0 |
| ESLint seluruh proyek | FAIL | Awal 8 error dan 28 peringatan. Akhir 8 error dan 26 peringatan |
| next build | BLOCKED | Kompilasi dan TypeScript berhasil. Prerender /perangkat/dashboard berhenti karena konfigurasi Supabase belum lengkap, sama seperti awal |
| node --test tests/*.test.mjs | PASS | 21 dari 21 |
| npm run test:helpdesk | PASS | 120 kasus, 30 rute dan 6 peran. Pemeriksaan izin serta privasi juga lulus |
| Playwright lengkap | FAIL | 18 dari 24 lulus, enam kegagalan dari dua tes lama di tiga browser |
| Playwright khusus retro | PASS | 9 dari 9 dalam Chromium, Firefox dan WebKit |
| Landing dan sumber CMS | PASS | HTTP 200. Judul hero, gambar, anggota bagan, berita dan popup tampil |
| Judul halaman sesuai nama Lumpatan | FAIL | Metadata Sanity masih mengirim Desa Bandar Jaya. Dibiarkan sesuai instruksi |
| Menu, submenu dan cari menu | PASS | Profil Desa dan Kabar Desa dibuka, Escape menutup, pencarian Berita mempersempit hasil |
| Popup | PASS | Gambar 1600 px di desktop, varian seluler, tutup dengan Escape dan tombol, tidak muncul lagi sesudah reload versi yang sama |
| Tema dan lencana | PASS | Paper, Midnight, Kontras tinggi, Lite, pemulihan preferensi, dua gambar, filter none dan ukuran stabil |
| Gerak | PASS | Hover mouse menghasilkan skala 1,045. Lite dan reduced motion menghasilkan skala none dan transisi 0 detik |
| Statistik | PASS | Enam kategori dipertahankan. Tombol, panah keyboard dan pilihan Pendidikan bekerja. Keadaan data kosong teruji |
| Grafik demografi produksi | BLOCKED | Tidak tersedia koneksi Supabase. Perhitungan persentase dan detail batang diperiksa memakai fixture terpisah |
| Berita | PASS | Scroll tombol lalu ArrowLeft kembali ke kartu pertama. Arsip dan satu detail dari slug CMS HTTP 200 |
| Pintasan lokasi | PASS | URL peta kosong, tautan jatuh ke #kontak. URL yang terisi diperiksa dalam fixture |
| Peta interaktif penduduk | NOT VERIFIED | Pemicu lama tidak terpasang di beranda dan backend tidak tersedia |
| Galeri dan dokumen kosong | PASS | Pesan galeri kosong dan tiga kategori dokumen ke kontak dipertahankan |
| Lightbox, tautan berkas dan UI pemulihan | PASS | Fixture di Chromium dengan komponen aktual, pengganti Next dan Sanity lokal. Foto besar hanya saat dibuka, Escape, URL PDF, loading dan callback retry diuji |
| Unduhan asli, video, data tokoh dan indikator berisi data | NOT VERIFIED | Tidak tersedia sampel publik dari CMS untuk jalur ini |
| Tautan layanan | PASS | Empat kartu awal menuju /pelayanan dua kali, /#kontak dan /#dokumen. Tujuan fragmen tersedia. CTA navbar dan hero tetap menuju /pelayanan |
| /pelayanan | FAIL | HTTP 500 pada awal dan akhir. Tes lama expect(response.ok()) gagal pada tiga browser |
| /perangkat/login dan /portal/perangkat | PASS | Login 200, redirect menuju login, tidak ada pembungkus publik |
| /perangkat/dashboard dan alur terautentikasi | BLOCKED | Dashboard HTTP 500 sejak awal. Transaksi, akun, formulir dan penerbitan surat tidak diuji |
| Konsol dan jaringan | BLOCKED | Error konfigurasi Supabase tetap tercatat. Tidak ditemukan error JavaScript klien baru pada lintasan publik |
| Aksesibilitas otomatis | PASS | axe pada .village-os beranda dengan Paper, Midnight dan Kontras tinggi, lalu .village-content pada delapan halaman dalam Paper dan Midnight. Tidak ada temuan tersisa pada aturan WCAG A/AA yang dipindai |
| Audit manual WCAG menyeluruh dan perangkat fisik | NOT VERIFIED | Pengujian browser otomatis tidak menggantikan pembaca layar atau perangkat lapangan |

Error lint lama terdapat pada notification-settings-manager, population-map-canvas, population-map, signing-manager dan alamat-indonesia-field. Tidak dilakukan perbaikan pada modul administrasi atau UI bersama di luar cakupan.

## Lebar dan stabilitas

Lebar body sama dengan viewport pada 320, 360, 390, 768, 1024, 1280, 1440 dan 1920 px dalam tes beranda. Bingkai dan cap menjorok ke margin poster tanpa membuat halaman bergulir horizontal. Karusel dan bagan memiliki gulir lokal. Lencana navbar diukur dengan permintaan gambar sengaja ditahan dan kemudian diselesaikan.

| Lebar | Sebelum decoding | Sesudah decoding |
|---|---|---|
| 320 | 33 × 40 di (12, 14) | 33 × 40 di (12, 14) |
| 390 | 38 × 46 di (12, 11) | 38 × 46 di (12, 11) |
| 1440 | 51 × 62 di (80, 11) | 51 × 62 di (80, 11) |

Halaman berita, profil desa, profil tokoh, pemerintahan, pengumuman, kegiatan, informasi dan satu detail berita merespons 200 serta tidak melampaui lebar halaman pada 320 dan 1280 px di Chromium. Bukti visual tersedia dalam [laporan desain](LUMPATAN_UI_UX_REDESIGN_REPORT.md).

