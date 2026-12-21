# Arsitektur perjalanan

## Alur data dan ruang

Entry yang aktif adalah `src/app/(situs)/page.tsx`. Fungsi pengambilan konten, agregat, tipe dan pengaturan visibilitas tetap di server. Saat sampul aktif, urutan lintas kelompok mengikuti geografi. CMS mengurutkan anggota dalam kelompok masing-masing. Jika sampul dinonaktifkan CMS, halaman memakai urutan CMS penuh tanpa panggung. Pilihan ini membuat profil muncul lebih dahulu dari statistik dan layanan. Lingkungan tetap tampil saat satu kategori kosong.

| Ruang | Komponen | Peran dan interaksi |
| --- | --- | --- |
| Pembukaan | BagianHero, ArchitecturalCover, DawnStage, Office | Foto, mask, emisi, bendera, ridge, judul, lokasi, tautan pengantar |
| Dataran | journal-intro dalam BagianHero | Teks dan foto CMS, dua aksi, pintasan dan MapTicket. Peta eksternal hanya jika URL tersedia, selain itu kontak. Peta interaktif populasi tidak dipasang oleh entry ini. |
| Musi | BagianPengantarBeranda, BagianProfil | Naskah dan tautan riwayat di kiri, ruang terbuka di sepanjang rumah panggung. Bila tidak ada foto profil, lanskap menggantikan poster dekoratif. |
| Sawit | BagianStatistik, Counter, KaruselStatistik, BagianIndikatorCMS, BagianLayanan | Angka bebas, legenda dan garis pisah. Navigasi kategori dan batang tetap dari karusel. Tautan layanan tetap dari sumber asli. |
| Akar | BagianPemerintahan, BaganPemerintahan, BagianTokoh | Bagan transparan, simpul ringkas dan koneksi asli, geser mendatar di area bagan. Foto dan tautan tokoh jika tersedia. |
| Sedimen | BagianBerita, SliderBerita, NewsTrack, BagianGaleri | Foto utama, kontrol karusel, daftar pengumuman dan kegiatan, galeri dan Lightbox. |
| Minyak | BagianDokumen | Daftar horizontal di desktop dan susunan satu kolom di ponsel. Unduh bila file diterbitkan, kontak bila belum ada. Keterangan ilustrasi menyertai pipa. |
| Ufuk | BagianAjakan, SiteFooter | Panorama menggantikan latar panel CTA di beranda, teks dan tindakan dipertahankan. Footer berasal dari layout yang sama. |
| Di atas panggung | PublicTheme, PublicToolbar, BackToTop, WelcomeImagePopup | Navigasi, preferensi, dialog dan fokus M9. Tidak ada perubahan pada komponen bersama ini. |

## Kamera dan komposisi

`dawn-stage` tetap satu viewport. `panggung.tsx` memasang watchScene setelah subtree terhidrasi. Pengendali membaca lintasan, semua posisi data-land dan tinggi panggung sebelum memperbarui CSS. Satu antrean requestAnimationFrame menangani scroll pasif, pageshow, resize dan perubahan preferensi. ResizeObserver mengawasi tinggi jangkar dan panggung. Cleanup membatalkan frame dan melepas pendengar. Tidak ada timer minyak, penangkapan wheel atau setState kamera per piksel.

1. Kurva fajar lokal M9 dipertahankan. Lintasan menjadi 165svh atau 106svh di ponsel. Setelah lintasan dan jeda 35svh, transformasi tambahan memindahkan fasad dan seluruh mask yang terdaftar sebagai satu objek, hingga −19svh dan skala 81%. Vegetasi bergerak di depannya. Fasad tetap buram.
2. Enam grup data-plane memakai koordinat relatif terhadap tepi atas jangkar dibagi tinggi panggung. Dataran dan Musi berbagi panorama. Batas dekat memasuki layar dengan pengali 1,08 desktop atau 1,22 ponsel sebelum melambat ke rentang −23 hingga −39svh (ponsel hingga −32svh). Jarak dua jangkar menentukan durasi gerak lambat. Teks naik dan keluar mengikuti posisi dokumen. Gradien mengikuti kelompok teks. Sampul tidak diulang pada footer.
3. Hanya panggung saat ini dan tetangga yang berkomposisi. data-ready menghubungkan URL saat jangkar berjarak kurang dari 3,25 tinggi panggung. Browser mengelola dekode/cache WebP. URL dipertahankan untuk gerak balik, tanpa buffer JavaScript. data-active mengatur visibility dan jeda riak, kabut dan angin. Ponsel memakai WebP 900 px, memotong sisi lain panorama dan melepas kabut, tajuk jauh serta pelepah ekstra. Lompatan ke adegan belum dimuat dapat menunggu unduhan pada koneksi lambat.
4. Pada bidang dataran, .bank menutup kantor. .plate dan .water memakai satu URL dengan mask di bawah garis pantai, skala air berpusat di 60%. .boat SVG mengikuti progres lokal. .near menutup tepi bawah. Dua kedalaman .crowns, .plate kebun dan .fronds memakai crop berbeda. .grass mengikat pangkal akar. Mask diagonal menyambung loam, sedimen dan batu berpori. Kilau mineral CSS tipis bergerak dengan progres lokal.
5. Elemen .bore tunggal disisipkan setelah batu berpori dan sebelum ufuk. Kepala pipa mengikuti permukaan sampai melewati bidang atas, lalu hanya rentang terlihat yang digambar. Sambungan menggunakan sisa pembagian per 238 px. Posisi refleksi .crude berasal dari jarak ke permukaan, dikalikan 1,32 dan dilipat setiap 190 px untuk tekstur berulang. Nilai --flow turun saat gulir maju sehingga sorot naik. --depth menambah intensitas. Gerak mundur mengembalikan posisi yang sama. Mask radial dari kanan atas mengungkap ufuk dan menutupi pipa. Ufuk tetap aktif selama footer.
6. Lite dan reduced motion mempertahankan sampul statis M9, gambar tiap kelompok dan pipa statis. Tanpa JavaScript dan saat respons HTML terpecah, aturan scripting:none hanya menampilkan fragmen main.perjalanan publik di samping shell. Tata letak ini disederhanakan dan bergantung pada bentuk HTML streaming Next. Kontrol yang membutuhkan JavaScript tidak interaktif. Tema kontras memberi latar hitam pada ruang teks.

Batas desain berupa pengelompokan konten, alur dan pelat visual ada di beranda. Perubahan dawn.css menghapus aturan kertas M9 khusus anak .village-home. Gaya baru dibatasi dengan .perjalanan, .bentang atau :has(.perjalanan). Formulir, peta penduduk, halaman dalam, data sumber dan dependensi tidak diedit.

## Pemulihan posisi

Next dapat menyelesaikan streaming setelah browser berusaha memulihkan posisi dokumen. Pada pagehide, panggung aktif menyimpan alamat relatif beserta scrollY di sessionStorage tab pada kunci lumpatan:home-scroll. Setelah hidrasi, satu frame membaca dan membersihkan nilai. Koreksi instan hanya diterapkan pada navigasi bertipe reload ke URL yang sama dengan posisi tersimpan positif dan selisih lebih dari satu piksel. Jika penyimpanan dinonaktifkan, browser tetap menangani pemulihan. Tidak ada penulisan per guliran.
