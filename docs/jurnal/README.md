# Lumpatan — The Living Village Journal

[Galeri 42 tangkapan layar](galeri.html) · [Konsep editorial](konsep.jpg) · [Catatan tahapan](checkpoint.md) · [Daftar perubahan dan SHA-256](perubahan.csv) · [Aset siap pakai](aset-lumpatan.zip)

Buka [beranda lokal](http://localhost:3000/) saat server pengembangan aktif. Tutup pengumuman dengan Escape bila muncul, pilih tema Kertas Lumpatan, nonaktifkan Lite dan gunakan preferensi gerak normal untuk melihat urutan penuh. Tekan Tab untuk mencapai tautan pengantar. Urutan dan visibilitas bagian tetap mengikuti pengaturan CMS.

## Ruang lingkup dan arah desain

Sebelum rekonstruksi, halaman memakai gaya retro dan struktur presentasi terpisah. Versi jurnal menyatukan navigasi, sampul, pengantar, profil, pemerintahan, statistik, tokoh, layanan, arsip, artikel, pengumuman, galeri, dokumen dan ajakan dalam lingkup publik. Data kosong tetap memakai keadaan kosong. Grafik donat untuk 1–6 kategori memakai agregat yang sama dengan grafik batang. Formulir dan pengalihan portal tetap mengikuti sistem lama. [Desktop awal](sebelum1440.jpg) · [Ponsel awal](sebelum390.jpg) · [Berita](berita.jpg) · [Artikel](artikel.jpg) · [Pemerintahan](pemerintahan.jpg) · [Informasi](informasi.jpg).

Revisi terakhir mengganti judul yang langsung terlihat dan pengulangan kantor di atas footer. Kini satu latar siang bertahan di belakang konten. Footer hijau dengan tepi kertas menutup komposisi. Logo, kontak yang tersedia, tautan portal, ikon SVG, tombol layanan dan kontrol kembali ke atas tetap ada. Bila CMS tidak memasok foto profil, panel profil menggunakan ilustrasi.

- Token dalam `.village-os` memakai kertas #F5EFE3, bidang baca #FFF9EC, tinta #352C25, hijau #294D3B, terakota #B85C38 dan emas #D4A34D. Warna fokus #1753BF. Lebar konten maksimum 1340 px, sela 16–30 px, jarak vertikal 44–82 px.
- Fraunces untuk judul, Plus Jakarta Sans untuk isi, Caveat untuk catatan. Dua WOFF2 Latin lokal beserta lisensi Fontsource ada di public/jurnal. Ikon garis dan ranting dibuat dengan SVG. Bidang foto, bayangan tipis, garis pemisah dan kertas sobek membentuk hierarki.
- Pemilih tema menyimpan preferensi lokal, termasuk Lite. Layanan memakai ThemeProvider yang sudah ada. Menu adaptif, dialog pengumuman, fokus papan ketik dan Escape tetap tersedia. Magnet tombol dan label kursor hanya untuk penunjuk presisi. Efek gerak menghormati preferensi sistem.
- Revisi terbatas pada `src/app/(situs)/dawn.css`, `public-content.css`, `src/components/beranda/bagian-hero.tsx`, `bagian-profil.tsx`, `src/components/publik/public-theme.tsx`, `jurnal/arsitektur.tsx`, `jurnal/panggung.tsx`, `jurnal/gerak.ts`, `src/components/tata-letak/site-footer.tsx`, dua SVG bukit, tes dan dokumentasi. File page.tsx, layout.tsx dan public-shell.css pada grup situs tidak perlu diubah lagi saat revisi. CSV mencatat akumulasi pekerjaan awal dan revisi di src, public dan e2e. Kolom tengah hanya tersedia bila ada salinan tahap antara.

## Susunan visual dan gerak

Beranda yang memiliki sampul menjadi konteks tersendiri. Di bawah panel artikel ada satu `.dawn-stage` berposisi fixed dengan z-index 0 dan tinggi 100svh. Pengikat klien di panggung.tsx mulai bekerja setelah hero terhidrasi dan membersihkan pendengar ketika komponen dilepas. Halaman dalam tidak memasang panggung.

| Urutan di dalam panggung | Isi |
| --- | --- |
| 1 dan 2 | Langit malam, lapisan fajar dan siang sesuai urutan DOM, kemudian kabut atmosfer |
| 3 | Judul HTML dan label di dalam jendela yang dibatasi di bawah navigasi dan di dasar lembah |
| 4 dan 5 | Mask SVG bukit jauh dan dekat, gradien dan tekstur. Polygon menjadi cadangan bila mask tidak didukung |
| 6 | Fasad dengan tanah, emisi jendela dan bendera memakai urutan lokal 1–3. Pada ponsel bendera menyatu dengan foto |
| 7 dan 8 | Vegetasi dekoratif dan petunjuk gulir |
| Di atas panggung | Panel beranda dalam aliran dokumen pada tingkat 1, lalu navigasi dan kontrol publik |

Pengendali tunggal di gerak.ts menghitung `p = clamp(-top / height, 0, 1)` dari .dawn-track. Tinggi lintasan 125svh di desktop dan tablet serta 65svh di ponsel. Ruang sampul 200svh atau 152svh membuat kertas masuk menjelang akhir lintasan. Scroll pasif dijadwalkan sekali per frame lewat requestAnimationFrame. IntersectionObserver memantau lintasan dan melepas pendengar setelah keluar layar. Perpindahan jangkar, ukuran layar dan perubahan preferensi memperbarui posisi. Tidak ada render React per frame atau penguncian gulir dokumen.

| Progres | Tampilan |
| --- | --- |
| 0–15% | Langit malam, lampu menyala, judul beropasitas 1 berada di bawah kontur bukit |
| 15–45% | translateY mengangkat teks dari jarak 48–50svh. Siluet buram di depan huruf membuka celah yang berbeda di setiap bagian. Fajar berkembang sampai 42% |
| 45–70% | Kurva naik melambat. Siang masuk pada 39–70%, emisi turun pada 15–68%. Fasad mencapai transformasi terakhir |
| 70–100% | Kantor berhenti. Petunjuk hilang pada 71–79%, judul keluar ke atas pada 79–100%, panel sobek melintas di depannya |
| Setelah lintasan | Latar tetap pada bingkai yang sama. Panel baca pekat dan celah antarbagian memperlihatkan arsitektur secara bergantian. Panel ajakan dan footer menutup latar |

Gulir balik menghitung ulang nilai yang sama dari posisi aktual. Tablet menghentikan gerak bukit. Ponsel juga menahan posisi bangunan dan memakai gambar lebih kecil. Mode Lite, reduced motion dan browser dengan scripting none memakai komposisi siang statis dalam aliran halaman.

## Aset dan asal gambar

Sumber yang tersedia adalah [foto JPEG asli](D:/0000MASKHOZIN/PAUD%20DAMAR%20PITULAS/WhatsApp%20Image%202026-12-19%20at%2020.52.42.jpeg) ukuran 1535 × 1181. Nama WebP yang disebut dalam brief tidak ditemukan. Arsitektur, tulisan di gedung dan bendera diambil dari foto. ImageGen bawaan menghasilkan tiga langit rekonstruksi dan tekstur kertas dengan [prompt ini](prompts.md). Bukit merupakan ilustrasi, bukan pengukuran topografi. [Spesifikasi dimensi, alfa dan ukuran](aset.json) mencakup 20 berkas gambar.

| Berkas di public/jurnal | Fungsi |
| --- | --- |
| kantor-original-day.webp | Salinan foto siang dalam WebP kualitas 95 |
| sky-night.webp, sky-dawn.webp, sky-day.webp | Latar bersih yang berganti berdasarkan posisi gulir |
| kantor-building-cutout.webp | Potongan bangunan transparan pada koordinat foto |
| kantor-night-reference.webp, kantor-dawn-reference.webp, kantor-day-reference.webp | Tiga komposit pembanding dengan arsitektur terdaftar |
| window-light-mask.png, window-light-overlay.webp | Mask dan emisi hangat. Masing-masing berisi 30.277 piksel beralfa, nol piksel emisi di luar mask atau fasad |
| garden-foreground.webp, flag-foreground.webp, ground-environment.webp | Taman, tiang beserta bendera, dan lingkungan termasuk jalan |
| torn-paper-edge.svg, paper-texture.webp | Kontur sobek responsif dan ubin serat halus |
| bukit-jauh.svg, bukit-dekat.svg | Siluet untuk menutup dan membuka judul |
| fasad.webp, kantor-768.webp, kantor-1535.webp | Gabungan desktop tanpa tiang, gabungan seluler dengan tiang, salinan gabungan resolusi penuh untuk referensi |

Skrip [lapisan.mjs](lapisan.mjs) memakai Sharp dan mask vektor pada koordinat foto. Semua potongan harus memakai asal dan skala identik. Area yang tertutup permanen tidak direka ulang. Menggeser tiang atau bagian taman secara bebas dapat memperlihatkan lubang. Di layar, lapisan tersebut tetap terdaftar. Referensi konsep memakai judul HTML dan tepi kertas melalui gaya tangkapan khusus. Foto produksi tidak memuat teks atau navigasi tambahan.

## Bukti pengujian

[Hasil per tahap](scroll/measurements.json) · [Pemeriksaan halaman dan aksesibilitas](browser.json) · [Malam](scroll/desktop-01-night.jpg) · [Fajar](scroll/desktop-04-mountain.jpg) · [Siang](scroll/desktop-05-lock.jpg) · [Profil](scroll/desktop-08-profile.jpg) · [Footer](scroll/desktop-11-footer.jpg) · [Ponsel](scroll/mobile-05-lock.jpg) · [Tablet](scroll/tablet-04-mountain.jpg).

Dua tangkapan PNG pada posisi yang sama dibandingkan dengan dan tanpa judul. Piksel dihitung jika selisih salah satu kanal lebih dari 3. Pada ketiga ukuran, judul menghasilkan 0 piksel saat awal, 15% dan setelah kembali ke atas. Posisi dan dimensi kantor tetap sama dari 71% melalui pengantar, statistik, profil, kabar, ajakan dan footer. Tidak ada duplikasi di footer.

| Chromium | Piksel pada 35% | Piksel pada 44% | Piksel pada 71% | Y kantor terkunci |
| --- | ---: | ---: | ---: | ---: |
| Desktop 1440 × 900 | 1.977 | 29.793 | 78.991 | 298,18 px |
| Tablet 820 × 1180 | 13.268 | 28.567 | 30.587 | 611,92 px |
| Ponsel 390 × 844 | 3.002 | 8.148 | 10.072 | 497,65 px |

- Typecheck lulus. Playwright untuk lumpatan-jurnal dan lumpatan-retro lulus 12 dari 12 pada Chromium, Firefox dan WebKit. WebKit membulatkan DOMRect pada gulir dalam sehingga perbandingan lintas mesin memakai toleransi 0,05 px. Pengujian sebelumnya juga meluluskan 21 tes unit dan 120 kasus helpdesk.
- Sepuluh rute termasuk detail berita dan pengumuman merespons 200. Lebar uji 320–1920 px. Tidak ditemukan luapan horizontal, jangkar hilang dalam halaman, pageerror atau peringatan hidrasi pada pemeriksaan akhir. Tanpa JavaScript, menu dan siang statis tersedia. axe-core tidak melaporkan pelanggaran otomatis WCAG 2.0/2.1 A dan AA pada .village-os untuk sepuluh rute dan dua variasi tema tambahan. Cakupan ini terbatas pada keadaan layar yang diuji.
- Pengalihan masyarakat dan perangkat memberi 307 ke /pelayanan dan /perangkat/login. Login merespons 200. /pelayanan dan /admin merespons 500. Konsol mencatat kegagalan statistik demografi server. Konfigurasi lokal NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY belum tersedia. Kompilasi Next dan TypeScript berhasil tetapi prerender /pelayanan dan /perangkat/dashboard gagal pada build akhir. Build dijalankan dengan `npm --ignore-scripts run build` untuk menjalankan next build tanpa menulis ulang indeks helpdesk dan font lewat prebuild.
- Uji smoke bandar-jaya terdahulu meluluskan 3 dari 9. Pada tiap mesin judul tab yang dikirim CMS adalah “Desa Bandar Jaya” dan pelayanan gagal dibuka. Popup dan sebagian isi juga menyebut Bandar Jaya. Tidak ada penggantian data. Grafik, galeri, tokoh, kegiatan, dokumen dan katalog layanan yang tidak berisi data nyata belum dapat diperiksa dalam keadaan terisi. Dashboard, autentikasi dan pengiriman formulir tidak diuji.
- Lint keseluruhan masih mencatat 8 error lama dan 26 peringatan. Error berasal dari notification-settings-manager, population-map-canvas, population-map, signing-manager dan alamat-indonesia-field. Tidak ada error lint pada berkas revisi.

## Pengukuran performa

Chromium lokal dalam mode pengembangan, konteks baru per lebar, tanpa simulasi jaringan, tunggu 3,5 detik setelah load dengan popup bawaan. [Pengukur](ukur.mjs) menjumlahkan entri layout-shift tanpa input baru selama jendela tersebut. Angka ini hanya indikasi kestabilan muat awal. Data awal satu kali pada sebelum*.json. Kolom jurnal dan revisi memakai median tiga kali pada ukur1–3 dan final1–3. Total transfer mencakup dokumen dan sumber daya yang terlapor. /jurnal/ mencakup font dan tekstur.

| Perangkat dan metrik | Awal | Jurnal sebelum revisi | Revisi |
| --- | ---: | ---: | ---: |
| Desktop, transfer byte | 1.181.162 | 1.614.474 | 1.619.615 |
| Desktop, /jurnal/ byte | 0 | 442.239 | 447.396 |
| Desktop, LCP ms | 676 | 1.436 | 1.432 |
| Desktop, jumlah pergeseran | 0,47203 | 0,01126 | 0,00008 |
| Ponsel, transfer byte | 1.180.084 | 1.421.929 | 1.422.285 |
| Ponsel, /jurnal/ byte | 0 | 249.659 | 251.482 |
| Ponsel, LCP ms | 1.224 | Tidak terekam | Tidak terekam |
| Ponsel, jumlah pergeseran | 0,36125 | 0,00587 | 0 |

Dibanding versi jurnal, transfer bertambah 5.141 byte di desktop dan 356 byte di ponsel. Dibanding tampilan awal, tambahan mencapai 438.453 dan 242.201 byte karena gambar dan font baru. LCP desktop juga lebih lambat dari halaman awal. Perbedaan 4 ms antarrevisi berada dalam variasi pengukuran. INP, CLS lapangan, konsumsi memori jangka panjang, perangkat fisik dan performa produksi belum terukur.

## Melanjutkan dan memulihkan

1. Lihat [checkpoint](checkpoint.md), [perubahan](perubahan.csv) dan [galeri](galeri.html). Bandingkan hash sebelum menerapkan perubahan lain. Data, pengaturan dan urutan CMS tetap di server. Tidak ada perubahan pada database, SQL, Supabase, Sanity, API, autentikasi, dashboard, alur layanan, paket atau konfigurasi deploy. Tidak ada push atau deploy.
2. Gunakan server pengembangan yang sudah ada. Bila perlu jalankan `node node_modules/next/dist/bin/next dev` dari akar proyek saat port 3000 kosong. Jalankan `node docs/jurnal/scene.mjs`, `node docs/jurnal/verifikasi.mjs` dan `node docs/jurnal/ukur.mjs cek-`. Set AXE_JS ke lokasi axe.min.js agar pemeriksaan aksesibilitas diikutkan. Dua skrip pertama menulis ulang hasil di sini sehingga simpan hasil lama terlebih dahulu.
3. Untuk regresi jalankan `npm run typecheck`, `npm run lint` dan `node node_modules/@playwright/test/cli.js test e2e/lumpatan-jurnal.spec.ts e2e/lumpatan-retro.spec.ts --workers=3`. Ulangi build dan pemeriksaan layanan hanya di lingkungan uji yang telah dikonfigurasi. Konfirmasi identitas sumber CMS sebelum rilis. Jangan mengisi data contoh atau mengubah konfigurasi dalam revisi visual.
4. Untuk memeriksa dimensi dan alfa gunakan `node docs/jurnal/aset.mjs`. Regenerasi menimpa aset. Bila benar-benar perlu, jalankan lapisan.mjs di salinan kerja dengan dua argumen berupa jalur JPEG asli dan folder empat PNG sumber `C:/Users/LENOVO/.codex/generated_images/01a293ff-d889-7010-ba46-837e3d02a221/`. Pemetaan awalan nama ada di skrip. Simpan SVG bukit terpisah.
5. Folder proyek tidak memiliki metadata Git. Cadangan lokal M0 ada di `D:/_bandarjaya/lumpatan-checkpoint-01a293ff`. Subfolder prerevisi berisi salinan kode UI serta tes dan dokumentasi sebelum revisi terakhir. Aset umum tidak disalin ulang di tahap tersebut. Log uji ada di folder cadangan.
6. Untuk membatalkan perubahan, buat salinan baru dari keadaan saat ini. Pilih hanya file di CSV sesuai tahap yang akan dikembalikan. Bila hash saat ini berbeda dari AfterSHA256, bandingkan manual dan pertahankan suntingan pemilik. Untuk pembatalan revisi saja, ambil berkas yang berubah dari prerevisi, pindahkan panggung.tsx dan dua SVG bukit ke cadangan jika tidak lagi dirujuk, lalu pulihkan tes dan dokumentasi terkait. Untuk pembatalan keseluruhan, salin kembali file lama dari M0 dan arsipkan file berstatus NEW serta docs/jurnal setelah memeriksa rujukannya. Jangan timpa seluruh direktori. Ulangi typecheck dan uji rute publik.

