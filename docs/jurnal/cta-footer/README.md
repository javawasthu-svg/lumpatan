# Minimal Botanical CTA dan footer

[Beranda lokal](http://localhost:3000/#judul-bantuan) · [Footer lokal](http://localhost:3000/#kontak)

Perubahan menyentuh BagianAjakan, SiteFooter, dan stylesheet public-footer.css yang dimuat dari layout situs. Layout portal pelayanan tetap memanggil varian footer sebelumnya. CTA mempertahankan judul, deskripsi, label utama dan URL dari CMS jika tersedia. Kontak terverifikasi dan jam pelayanan dari CMS tetap dapat dibaca di footer. Varian ringkas menggabungkan tautan pelayanan ke Portal Digital dan mengandalkan tombol kembali ke atas yang sudah tersedia.

| Lebar | CTA sebelum → sesudah | Footer sebelum → sesudah |
| --- | ---: | ---: |
| 1920 px | 400 → 179 px | 679 → 378 px |
| 1366 px | 373 → 158 px | 667 → 375 px |
| 768 px | 274 → 176 px | 1.165 → 489 px |
| 390 px | 302 → 210 px | 1.431 → 757 px |

Verifikasi Chromium di beranda dan Berita Desa pada empat lebar menghasilkan HTTP 200 tanpa luapan horizontal atau galat hidrasi yang tertangkap. Pemeriksaan membandingkan tujuan tautan sebelum dan sesudah serta menguji aktivasi CTA dengan keyboard, tautan ke kontak, tautan Berita Desa dan tema malam. Tiga pengujian Playwright Chromium untuk navigasi, tema dan gerak rendah lulus, bersama typecheck dan ESLint.

## Checkpoint

Berkas sebelum perubahan ada di D:/_bandarjaya/lumpatan-cta-footer-baseline. Pulihkan hanya tiga berkas yang tersalin dengan jalur relatif yang sama di dalam proyek. Setelah import public-footer.css hilang dari layout, arsipkan stylesheet baru jika ingin ikut membersihkannya. Tangkapan dan laporan sebelum serta sesudah berada di direktori ini.

## Ulangi pemeriksaan

- Ambil gambar kondisi aktif dengan node docs/jurnal/cta-footer/visual.mjs sesudah.
- Periksa tautan, tema dan ukuran dengan node docs/jurnal/cta-footer/verifikasi.mjs.
