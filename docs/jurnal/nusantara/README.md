# Nusantara Living Heritage · R13

[Buka galeri perbandingan](galeri.html) · [Situs lokal](http://localhost:3000/) · [Daftar berkas dan SHA-256](checkpoint.csv)

## Cakupan

Checkpoint sebelum perubahan ada di `D:\_bandarjaya\lumpatan-R13-baseline`. Salinan src, public dan e2e dibuat sebelum penyuntingan. Arsip sebelumnya tetap ada di [Living Landscape](../living-landscape/README.md), termasuk dokumentasi, aset dan pengukuran. File bentang.css, bentang.tsx, pengujian khusus perjalanan, serta gerak.ts versi lama dapat ditemukan di jalur relatif aslinya dalam checkpoint. Aset public/jurnal/bentang tetap utuh. Beranda memakai foto CMS untuk profil bila tersedia. Ilustrasi Musi dipakai sebagai latar cadangan pada profil. Tidak ada regenerasi foto, perubahan konfigurasi, instalasi font, push atau deployment.

## Implementasi

- Entry point src/app/(situs)/page.tsx menggunakan BagianHero, BagianPengantarBeranda, BagianProfil, BagianStatistik, BagianIndikatorCMS, BagianLayanan, BagianPemerintahan, BagianTokoh, BagianBerita, BagianGaleri, BagianDokumen serta BagianAjakan. Hero yang aktif selalu membuka beranda. Urutan setelahnya mengikuti pengaturan CMS, lalu urutan bawaan untuk bagian yang belum diatur. Visibilitas tetap dibaca dari CMS.
- Panggung sticky berada dalam .dawn. Perjalanan gulir tambahan 94svh di desktop dan 65svh di ponsel. Langit, lampu kantor, bendera, vegetasi, perbukitan dan kemunculan judul dikendalikan gerak.ts. Observer melepaskan listener gulir hero di luar sampul. Mode Lite dan reduced motion langsung menampilkan siang. Tidak ada bidang geologi, pipa atau animasi global perjalanan.
- Akses cepat muncul langsung setelah hero. Pengantar memakai judul dan isi hero CMS bersama potret Kepala Desa aktif jika tersedia. Tidak ada sambutan yang ditulis atas nama pejabat. Profil memakai foto lingkungan. Potensi mengambil field potentials dari profil publik yang sama dan hanya muncul jika berisi data. Statistik, layanan dan tautan lama dipertahankan. Potret pejabat dilengkapi bagan yang dapat dibuka. Berita utama tetap dapat digeser. Dua artikel pendamping, daftar pengumuman dan kegiatan, galeri, direktori dokumen, kontak dan footer menggunakan alur normal.
- public-shell.css dan heritage.css membatasi token ke .village-os pada layout situs. Aturan html:has(.village-os) meniadakan jarak jangkar ganda hanya saat layout ini aktif. Fraunces untuk judul dan Plus Jakarta Sans untuk isi dan angka. Palet hutan, hijau, sage, ivory, emas dan terakota mendukung pilihan tema publik. dawn.css diimpor hanya di beranda.
- Halaman dalam menggunakan layout situs yang sama. Rute yang diperiksa meliputi /, /profil-desa, /pemerintahan, /informasi, /berita, /berita/[slug], /kegiatan, /pengumuman, /pengumuman/[slug] dan /profil-tokoh. Galeri, kontak dan dokumen berupa jangkar di beranda. Tidak ada publikasi kegiatan atau tokoh yang dapat dibuka untuk menguji kedua detail tersebut. Nama dan judul Bandar Jaya yang dikirim CMS tetap dipertahankan. Tidak ada pengisian data demografi atau galeri fiktif.

## Pengukuran lokal

| Beranda | Sebelum | Sesudah |
| --- | ---: | ---: |
| Tinggi 1366 × 768 | 18.844 px | 8.547 px |
| Tinggi 390 × 844 | 21.772 px | 11.787 px |
| Transfer sumber daya 1366 | 4.107.913 byte | 1.532.139 byte |
| Transfer sumber daya 390 | 2.141.671 byte | 1.336.225 byte |
| Permintaan /bentang/ per beranda | 9 | 0 |

Angka transfer adalah jumlah transferSize Resource Timing setelah gulir penuh di Chromium lokal pada server pengembangan. Cache, mode pengembangan dan batas pelaporan lintas origin memengaruhi angka. Hasil ini tidak mewakili waktu muat produksi. [Laporan awal](sebelum/report.json) dan [laporan akhir](sesudah/report.json) mencatat rute dan slug.

Enam putaran gulir Chromium setelah pengumpulan sampah mencatat 4.469 node tetap, 803 lalu 801 listener, nol elemen scene lama dan heap 13,61 hingga 13,80 MB. Pemeriksaan singkat ini tidak menjamin ketahanan sesi panjang. Lihat [data stabilitas](stabilitas.json).

## Verifikasi

- 20 kunjungan halaman pada dua lebar, semuanya HTTP 200 tanpa overflow horizontal, galat JavaScript atau peringatan hidrasi yang tertangkap. Sebagian gambar awal menampilkan pop-up CMS. Tangkapan halaman penuh dapat menyisakan ruang lintasan sticky. Gunakan urutan gulir untuk menilai transisi aktual.
- 21 posisi gulir per ukuran pada 1920 × 1080, 1366 × 768, 768 × 1024 dan 390 × 844. Hero juga diuji pada 844 × 390. Galeri memuat tema malam dan kontras.
- [Typecheck](typecheck.log) dan [ESLint](lint.log) lulus. [15 uji Playwright](test.log) lulus di Chromium, Firefox dan WebKit, termasuk pemeriksaan batas judul, reverse scroll, menu, bagan dan keyboard, tema, statistik serta reduced motion. Uji khusus pipa diarsipkan bersama fitur lama. [21 uji unit](unit.log) dan [120 kasus perutean helpdesk](helpdesk.log) lulus.
- 73 berkas src/app/perangkat dan src/components/perangkat identik dengan checkpoint sebelum R13. Seluruh berkas public juga identik. [Pembanding lama](protected.csv) memakai hash R11 dan mencatat satu perbedaan indeks otomatis helpdesk yang sudah ada sebelum R13. Hash indeks sebelum dan sesudah R13 identik di checkpoint.csv. Dashboard tidak diuji sebagai pengguna yang masuk.
- Penghambat lama terpisah. /pelayanan dan /admin masih HTTP 500 pada konfigurasi Supabase lokal. /informasi menampilkan pemberitahuan katalog tidak tersedia. Tidak ada perubahan alur pelayanan, autentikasi, basis data, API, CMS, helpdesk atau environment.

## Pemulihan

Dari akar proyek, jalankan `./docs/jurnal/nusantara/rollback.ps1 -WhatIf` untuk meninjau pemulihan. Simulasi berhasil untuk 25 jalur. Jika ingin kembali ke keadaan sebelum R13, hentikan server lokal lalu jalankan `./docs/jurnal/nusantara/rollback.ps1` dan periksa konfirmasi. Skrip memeriksa hash arsip dan berkas aktif terlebih dahulu, menyimpan salinan heritage.css lalu mengembalikan hanya jalur yang berubah. Skrip berhenti bila ada penyuntingan baru. Jalankan ulang server lokal dan typecheck setelah pemulihan. Pemulihan aktual belum dijalankan agar desain R13 tetap aktif.

