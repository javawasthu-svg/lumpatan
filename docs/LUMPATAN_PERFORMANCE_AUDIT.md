# Audit performa mobile

Lighthouse CLI 13.9.1 menggunakan Chromium Playwright headless di http://localhost:3000/ dengan profil mobile simulasi bawaan, penyimpanan awal kosong dan popup aktif. Satu pengukuran awal dan satu pengukuran versi akhir pada server Next dev yang sama. Data mentah yang dipilih beserta dua percobaan pengembangan ada di [lighthouse.json](retro/lighthouse.json). Variasi jaringan Sanity dan beban mesin dapat memengaruhi hasil.

| Metrik | Awal | Akhir | Target |
|---|---:|---:|---:|
| Performance | 61 | 73 | ≥90 |
| Accessibility | 100 | 100 | ≥95 |
| Best Practices | 96 | 96 | ≥95 |
| SEO | 100 | 100 | ≥95 |
| FCP | 0,91 dtk | 0,91 dtk | — |
| LCP simulasi | 8,69 dtk | 9,45 dtk | ≤2,5 dtk |
| CLS | 0,261 | 0 | ≤0,1 |
| Total Blocking Time | 88 ms | 135 ms | — |
| Speed Index | 2,57 dtk | 3,27 dtk | — |
| Transfer | 1.783.526 B | 1.503.671 B | — |
| Hero mobile | 77.275 B | 57.676 B | ≤250 KB |

Bobot transfer turun sekitar 15,7%. Skor performa naik 12 poin, terutama bersamaan dengan hilangnya pergeseran tata letak. LCP, Speed Index dan waktu pemblokiran memburuk. INP lapangan belum diukur. TBT bukan ukuran INP. Tidak ada klaim bahwa Core Web Vitals atau target performa produksi telah tercapai.

## Anggaran aset dan diagnosis

- Foto utama dikirim lewat Sanity srcSet, 480–1280 px. Permintaan desktop 1440 px pada DPR 1 menghasilkan isi gambar 39.555 B. Lencana WebP transparan 39.798 B dan WOFF2 Latin 21.968 B. Tidak ada paket runtime baru.
- Manifest klien beranda dari tahap kompilasi akhir merujuk empat chunk unik untuk modul publik dan beranda. Gzip per berkas menghasilkan 3.515 + 7.911 + 9.359 + 4.876 = 25.661 B. Angka ini meliputi modul bersama yang dirujuk, bukan delta seluruh aplikasi. Build berhenti saat prerender sehingga ukuran produksi yang benar-benar ditransfer belum diverifikasi.
- Gambar latar grafik tidak diminta saat kategori kosong. Berita dirender di server, dengan kendali gulir di klien. Peta penduduk dipisahkan melalui dynamic import. Lencana dicoba dengan respons gambar ditahan. Batas elemen identik sebelum dan sesudah decoding.
- Pada kunjungan pertama, poster pengumuman seluler mentransfer 238.859 B. Percobaan meminta poster lebih awal mencatat CLS 0,391 pada dialog. Percobaan dibatalkan. Versi akhir mempertahankan ukuran sumber semula dan menyediakan dimensi asli dari jalur gambar Sanity. Browser dapat mencadangkan proporsi gambar.
- Server dev memuat React development, Next DevTools dan runtime pengembangan. Ketiganya melebihi 600 KB transfer pada pengujian antara. Konsol juga mencatat kegagalan konfigurasi Supabase. Lighthouse tidak menyediakan rincian elemen LCP untuk pengujian ini sehingga penyebab tunggal belum terbukti.

## Pengukuran berikut

Setelah build produksi di lingkungan yang sudah terkonfigurasi berhasil, ukur ulang lewat next start. Ambil median setidaknya tiga pengukuran untuk kunjungan pertama dengan popup dan kunjungan berulang setelah ditutup. Periksa waktu respons CMS, penemuan gambar terbesar, hidrasi, pemuatan font dan waktu kerja thread utama sebelum mengubah strategi pengiriman aset. Ukur INP di perangkat nyata.

