# Verifikasi regresi

## Bukti batas kerja

[Manifest terlindungi](terlindungi.csv) mencocokkan 251 hash SHA-256 sebelum dan setelah revisi, termasuk 73 berkas di src/app/perangkat dan src/components/perangkat. Seluruhnya sama. Pembanding juga mencakup API, pustaka, aset jurnal lama, docs/jurnal M9, paket dan next.config.ts. [Daftar perubahan](perubahan.csv) membandingkan 391 berkas checkpoint dan berkas baru pada cakupan yang sama. Folder hasil R3–R11 sendiri dikecualikan dari CSV.

Terdapat 6 berkas lama berubah dan 20 berkas baru di luar dokumentasi. Lima berkas lama implementasi adalah page.tsx dan dawn.css dalam grup situs, bagian-hero.tsx, arsitektur.tsx dan gerak.ts. Berkas lama keenam adalah uji lumpatan-jurnal. Berkas tambahan mencakup bentang.css, bentang.tsx, uji lumpatan-bentang dan 17 aset publik. Tidak ada perubahan ke dashboard, autentikasi, data, peta populasi, CMS, API, paket, konfigurasi layanan atau deployment. Pembuktian untuk dashboard memakai perbandingan kode, tanpa login, pengiriman formulir atau audit visual setelah autentikasi.

## Pengujian

- TypeScript tsc --noEmit lulus. ESLint pada berkas TypeScript/TSX revisi lulus. Lint menyeluruh lama tidak diulang.
- 21/21 pengujian unit dan 120/120 kasus knowledge routing helpdesk lulus. Pemeriksaan allowlist dan privasi juga lulus. Tidak ada pembuatan ulang indeks.
- [Playwright](e2e.log) memuat 18 kasus untuk Chromium, Firefox, WebKit. Pengujian M9 mengenai posisi kantor tetap selama pembukaan sekarang menguji kunci pada 72–80% progres lokal, dilanjutkan verifikasi penyusutan kantor dan ufuk sampai footer. Kontrol tema, Lite, lencana, navigasi, akses berita dan statistik tetap diuji.
- Pengujian baru menelusuri jangkar lingkungan, mengubah panjang bagian berita di DOM pengujian, memeriksa identitas node pipa, kedalaman, gerakan kilau pada transformasi aktual, pembalikan, keyboard End, reload dan gerak rendah. Dua kondisi balapan pada uji diperbaiki dengan menunggu scrollend serta memilih shell terhidrasi saat Next mengirim fragmen baru. Masalah terpisah pada pemulihan posisi diperbaiki di pengendali. [Enam reload Chromium](reload.json) di informasi dan dokumen menunjukkan selisih akhir 0–1 px.
- [Audit beranda](audit.json) mencatat 16 rujukan jangkar valid. Sebanyak 13 dari 15 jalur termasuk beranda, detail artikel, pengumuman dan login memberi 200. /pelayanan dan /admin memberi 500 seperti M9. Tidak ada pageerror atau peringatan hidrasi pada pemeriksaan beranda. Gulir dokumen tidak meluap di 10 lebar 320–1920 px. Laporan juga memuat lebar internal yang melebihi beberapa container karena gradasi dekoratif. Area karusel dan bagan mendukung gulir mendatar lokal.
- Pemeriksaan otomatis axe-core WCAG 2.0 dan 2.1 A/AA pada .village-os Chromium di tema kertas, malam dan kontras tidak melaporkan pelanggaran setelah penyesuaian. Pemeriksaan ini tidak menilai keterbacaan setiap kombinasi teks dan latar dinamis. Tanpa JavaScript, navigasi dasar, gambar dan teks statis tersedia pada uji Chromium. Dialog interaktif dan karusel memerlukan JavaScript.

## Yang masih terbuka

Laporan build terakhir [M9](D:/_bandarjaya/lumpatan-checkpoint-01a293ff/build-revisi.log) menyebut prerender /pelayanan dan /perangkat/dashboard gagal karena konfigurasi Supabase belum lengkap. NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY tidak disediakan di proyek ini. Build produksi tidak diulang. Tidak ada perubahan environment. Konfigurasi dan konten masih perlu ditinjau sebelum rilis, khususnya identitas Bandar Jaya di Sanity. Data statistik, indikator, tokoh, dokumentasi, kegiatan, dokumen unduhan serta katalog layanan tidak semuanya tersedia untuk pengujian terisi. Tidak ada angka contoh, push atau deployment.
