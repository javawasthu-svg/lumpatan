# Lumpatan · The Living Landscape

[Buka beranda](http://localhost:3000/) · [Galeri interaktif](galeri.html) · [Rekaman turun dan naik](perjalanan.mp4) · [Konsep](konsep.jpg) · [Arsip aset](aset-bentang.zip)

Tutup pengumuman dengan Escape jika muncul. Pilih Kertas Lumpatan, matikan Mode Lite dan gunakan preferensi gerak normal untuk melihat perjalanan penuh. Geser dengan roda, sentuhan, scrollbar atau tombol bawaan browser. Tautan pengantar dan menu tetap tersedia.

## Peta pekerjaan

- [Checkpoint R3–R11](checkpoint.md), [perubahan dan SHA-256](perubahan.csv), [bukti berkas terlindungi](terlindungi.csv), [pemulihan ke M9](rollback.md).
- [Konsep dan storyboard](storyboard.md), [arsitektur dan audit komponen](architecture.md), [jangkar aktual tiap ukuran](scene-timeline.json). Persentase pada JSON menunjukkan offset atas elemen dibagi jarak gulir, dibatasi 100%. Adegan mulai terlihat sebelum jangkar mencapai bagian atas.
- [Manifest aset](asset-manifest.json), [prompt delapan gambar](image-generation-prompts.md), [eksportir](aset.mjs). Aset runtime berada di public/jurnal/bentang. Delapan gambar memiliki varian 1650 dan 900 px. Aliran minyak, sambungan, kabut, pantulan dan cahaya dibentuk dengan lapisan CSS. Pelat sungai memadukan tepian dan air, pelat tanah memadukan akar dan humus, pelat sedimen memadukan batu dan mineral. Pemakaian ulang tekstur mengurangi jumlah unduhan. Ukuran arsip tidak mewakili transfer awal.
- [Hasil pengujian visual](visual-test-report.md), [regresi](regression-report.md), [performa](performance-report.md), [catatan M9](../README.md).

Kantor berasal dari piksel foto M9. Lingkungan baru, sungai, perkebunan, geologi dan minyak merupakan ilustrasi artistik. Tidak ada koordinat, kedalaman, klaim sumur atau data cadangan lokal. Materi Sanity tetap memuat nama Bandar Jaya. Data agregat tidak tersedia pada konfigurasi lokal, sehingga tanda kosong tetap tampak. Periksa identitas dan kelengkapan data sebelum rilis.

## Pengulangan lokal

Jalankan dari akar proyek. Gunakan server yang sudah ada. Saat port kosong jalankan `node node_modules/next/dist/bin/next dev`. Hindari predev dan prebuild agar tidak menulis ulang indeks helpdesk atau font. Salin hasil lama ke arsip baru sebelum mengulang pengukuran karena skrip menulis ke foldernya sendiri.

```powershell
npm run typecheck
node --test tests/*.test.mjs
npm run test:helpdesk
node node_modules/@playwright/test/cli.js test e2e/lumpatan-jurnal.spec.ts e2e/lumpatan-retro.spec.ts e2e/lumpatan-bentang.spec.ts --workers=3 --reporter=list
$d = 'docs/jurnal/living-landscape'
node "$d/audit.mjs"
node "$d/reload.mjs"
node "$d/visual.mjs"
node "$d/galeri.mjs"
node "$d/detail.mjs"
1..3 | ForEach-Object { node "$d/ukur.mjs" "r$_-" }
node "$d/gerak.mjs"
node "$d/gerak.mjs" --video
& "$d/bukti.ps1"
```

Skrip rekaman menghasilkan WebM. Ekspor MP4 memakai ffmpeg H.264 dengan dua detik persiapan dipotong. Jalankan aset.mjs hanya jika hendak mengekspor ulang dari PNG lokal yang dicatat di manifest. Verifikasi hash lebih dahulu. Tidak ada perubahan paket, skema, data, konfigurasi lingkungan atau deployment. Tidak ada push atau deploy.
