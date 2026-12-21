# Desa Lumpatan • Retro Brutalist Village

Situs publik memakai komposisi poster dengan judul padat, foto berbingkai, cap sungai dekoratif dan empat pintasan. Label beranda aktif dicetak di atas bidang kuning. Foto, teks, tujuan tombol dan urutan bagian mengikuti CMS. Pada layar kecil teks dan tindakan mendahului kartu pos.

![Beranda](retro/desktop.png)

## Token

Semua variabel berlaku di dalam `.village-os` milik `src/app/(situs)/layout.tsx`. `public-shell.css` memuat palet, navbar, dialog, poster dan pintasan. `public-content.css` memuat bagian beranda, halaman isi, footer dan aturan gerak. Selektor `html:has(.village-os …)` hanya mengatur gulir ketika dialog publik terbuka atau gerak dikurangi.

| Peran | Variabel dan nilai Retro Paper |
|---|---|
| Kertas dan permukaan | `--paper #F4EBD8`, `--stock #FFF9EC`, `--v-surface` |
| Tinta dan garis | `--ink #171714`, `--v-ink`, `--v-border`, `--rule` 2 px |
| Primer dan sekunder | `--forest #244C3B`, `--gold #E9B949` |
| Aksen ilustrasi | `--orange #D94F26`, `--teal #397F7A` |
| Teks sekunder dan bayangan | `--v-muted #504E43`, `--shadow` 4 × 4 px tanpa blur |
| Status | `--success #20503C`, `--warning #764900`, `--error #9D2E14` |
| Fokus | `--focus #1753BF` dengan pemisah putih |

Gunakan Barlow Condensed Black 900 Latin untuk judul (`--display`, WOFF2 lokal, swap) dan Space Grotesk dari layout awal untuk isi (`--v-font`). Simpan lisensi SIL OFL bersama font. Palet malam memakai permukaan gelap dan teks terang. Tinta dan kertas di dalam ilustrasi tetap konstan agar warna tidak terbalik.

## Pola komponen

- `PublicBrand` menyimpan proporsi lencana. `PublicToolbar` mengatur submenu, tautan aktif, menu seluler dengan pencarian dan jejak halaman. `BackToTop` memindahkan fokus ke identitas di atas.
- Varian `.r-btn`, `.green`, `.outline-print`, `.r-square`, tautan teks dan `.r-option` berbagi aturan fokus serta respons interaksi. Gunakan tombol untuk tindakan dan Link untuk navigasi.
- `JudulBagian`, `.container`, `.profile-grid`, `.statistics-grid`, `.village-updates` dan `.gallery-grid` menjadi dasar komposisi. Kartu layanan, tokoh, dokumen, statistik, artikel dan pengumuman memakai kelas yang sesuai dengan isi.
- `PublicThemePicker`, `WelcomeImagePopup` dan `Lightbox` memakai dialog native. Daftar persyaratan memakai details dan summary. `NewsTrack` dan `KaruselStatistik` mendukung panah, sentuhan dan scroll snap. Kelompok tombol kategori memakai aria-pressed. `loading.tsx`, `not-found.tsx`, `error.tsx` dan keadaan kosong dibatasi pada segmen publik.
- `Counter` menganimasikan bilangan bulat terformat saat terlihat. Nilai asli tetap tersedia untuk pembaca layar. Saat menambah kartu, pertahankan nama aksesibel, ukuran gambar, sumber konten, tujuan tautan dan pesan kosong.

## Interaksi dan preferensi

```tsx
<Link href="/pelayanan" className="r-btn green" data-magnet>
  Pelayanan <Icon name="external" mono size={18} />
</Link>
```

Gunakan atribut hanya pada CTA penting. Untuk kartu, pasang pada span ikon agar bidang klik tetap stabil. Satu penangan Pointer Events mengukur target dalam requestAnimationFrame. Jangkauan 90 px dari tepi, perpindahan hingga 6 px per sumbu, skala hingga 1,045. Mouse halus saja. Kursor sistem tetap aktif.

Kunci lama `muara-teladan-public-theme` dipertahankan. Tema baru memakai id paper, night dan contrast. Delapan palet lama tetap dapat dipilih. Skrip awal hanya mengatur data pada pembungkus. `lumpatan-public-lite=1` mematikan magnet, transisi, tekstur titik, animasi angka dan putar otomatis. Preferensi reduced motion sistem tetap berlaku. Jangan mengubah penyedia tema portal.

[Midnight](retro/night.png) · [Kontras tinggi](retro/contrast.png) · [Lite](retro/lite.png) · [Seluler](retro/mobile.png)

