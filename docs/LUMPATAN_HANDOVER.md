# Checkpoint Desa Lumpatan

Lokasi proyek `D:\_bandarjaya\lumpatan`. Preview yang diuji [http://localhost:3000/](http://localhost:3000/). Server Next dev ini sudah berjalan saat pekerjaan dimulai. Gunakan Node 24 sesuai mesin pengujian. Jangan jalankan dua server pada port yang sama.

## Menjalankan ulang

Jika server belum berjalan dan node_modules sudah terpasang, jalankan dari root dengan PowerShell.

```powershell
node node_modules/next/dist/bin/next dev -p 3000
```

Perintah tersebut menjalankan Next tanpa memperbarui indeks helpdesk dan font surat. Perintah standar proyek npm run dev dan npm run build juga menjalankan hook prapersiapan itu. Pertahankan konfigurasi instalasi yang ada. Mesin ini belum menyediakan konfigurasi Supabase untuk portal dan dashboard.

```powershell
npm run typecheck
npm run lint
node --test tests/*.test.mjs
npm run test:helpdesk
npx playwright test e2e/lumpatan-retro.spec.ts --reporter=list
npx playwright test --workers=3 --reporter=list
node node_modules/next/dist/bin/next build
```

## Titik masuk

1. Layout publik memakai PublicTheme, PublicToolbar, PublicBrand dan SiteFooter dengan brandSlot. Komponen lain yang tidak mengirim slot tetap memakai LogoDesa asli.
2. Halaman (situs)/page.tsx mempertahankan urutan dan kondisi CMS. Berkas bagian-* ada di src/components/beranda. Primitive ikon, dialog, navigasi dan preferensi ada di src/components/publik.
3. Gunakan [panduan desain](LUMPATAN_RETRO_BRUTAL_DESIGN_SYSTEM.md) dan [katalog SVG](LUMPATAN_CUSTOM_SVG_ICON_CATALOG.md) untuk pengembangan. Font lokal dan lencana ada di public/themes/lumpatan-retro.
4. Lihat [laporan perubahan](LUMPATAN_UI_UX_REDESIGN_REPORT.md), [pengujian](LUMPATAN_REGRESSION_TEST_REPORT.md) dan [performa](LUMPATAN_PERFORMANCE_AUDIT.md). Screenshot ada di docs/retro. Snapshot sebelum perubahan tersedia sementara di `%TEMP%\lumpatan-retro-20261220` pada mesin kerja. Snapshot ini bukan riwayat Git dan dapat dibersihkan sistem.

## Pekerjaan lanjutan

- Sebelum publikasi, gunakan konfigurasi Sanity yang memang ditetapkan untuk instalasi ini. Pengguna meminta penyesuaian konten ditunda. Jangan membuat pengganti statis.
- Pada lingkungan resmi dengan Supabase yang sudah dikonfigurasi, ulangi build, tes akses dashboard, portal, statistik serta katalog. Backend, izin dan kredensial tidak diubah.
- Ulangi pemeriksaan galeri, unduhan dokumen, tautan peta, tokoh dan indikator menggunakan konten yang sudah diterbitkan. Jangan memberi akses publik baru ke peta penduduk tanpa penilaian data dan otorisasi.
- Ulangi Lighthouse produksi setelah build berhasil. LCP simulasi dev masih di atas anggaran. Jalankan uji perangkat nyata dan pembaca layar.
- Delapan error lint di luar situs publik dan dua asersi lama per browser tetap terbuka. Tidak ada commit, reset, push, deployment atau perubahan domain.

