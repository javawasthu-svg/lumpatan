# Evaluasi visual R10

[Galeri 84 gambar](galeri.html) · [Video MP4](perjalanan.mp4) · [Rekaman penuh WebM](perjalanan.webm) · [Cuplikan satu detik](rekaman.jpg)

Setiap ukuran memakai Chromium Playwright lokal dan skala piksel 1. Dialog ditutup dengan Escape, indikator pengembangan Next disembunyikan. Halaman memakai data yang diterima saat pengujian. visual.mjs memindahkan posisi asli dari awal hingga akhir setiap 5% dan menunggu 230 ms sebelum mengambil JPEG. Setiap berkas dibuka dan didekode di galeri. Gambar kontak dipakai untuk pemeriksaan komposisi, disertai pembesaran sampel. Tidak ada gaya pengganti untuk menghasilkan tampilan adegan.

| Layar | Gambar | Catatan |
| --- | ---: | --- |
| [1920 × 1080](desktop.jpg) | 21 | Panorama lebar, pipa kanan dan lantai rumput terlihat pada 50%. |
| [1366 × 768](laptop.jpg) | 21 | Nav tetap di atas, teks besar pada dataran dan peralihan sawit dapat diamati pada rangkaian detail. |
| [820 × 1180](tablet.jpg) | 21 | Foto pengantar di bawah teks. Bagan dapat digeser, susunan berita satu kolom. |
| [390 × 844](ponsel.jpg) | 21 | Fokus kamera di kanan, area baca menyisakan ruang pipa. Bagan tetap dapat digeser mendatar. |

[Transisi 1366](detail1366.jpg) dan [transisi 390](detail390.jpg) memberi 32 sampel tambahan per ukuran, dengan jarak relatif terhadap pengantar, kebun, tanah dan ufuk. Sampel persentase global dapat melewati judul atau momen fajar yang singkat. Periksa video untuk urutan lengkap. Video direkam di Chromium 1280 × 720 pada 25 fps, gerak turun sekitar 36,5 detik dan kembali sekitar 14,8 detik. MP4 memotong dua detik persiapan awal WebM. Perekaman mendahului penyempurnaan kilau mineral CSS, tema kontras, mode tanpa skrip dan pemulihan saat reload. Gambar galeri mencakup revisi visual terakhir.

## Pemeriksaan dan koreksi

- Bangunan menetap selama fajar. Perubahan skala dan posisi setelah fase itu diikuti naiknya daun melewati fasad. Tidak terlihat garis potong besar pada kantor. Tepi dataran lalu membuka tepian sungai. Hutan, rumah panggung, riak dan biduk muncul pada bidang pandang yang sama.
- Pada iterasi pertama tajuk menutup profil terlalu dini. Jarak transisi diperpanjang dan area tajuk dipotong ulang untuk menghindari tepi datar pada mahkota. Rumput dari bidang depan dan penampang akar bergerak bersama di batas perkebunan. Sedimen menyilang dari bawah, lalu berubah menjadi batu berpori.
- Pipa dipertahankan di sisi kanan. Kontak dokumen tidak lagi berimpitan dengan pendar keluar. Gerak kilau diuji terhadap arah dan posisi dua arah pada elemen yang sama. Setelah koreksi batas akhir, latar ufuk bertahan hingga dasar footer, termasuk saat footer lebih tinggi dari layar. Tidak ada pengulangan kantor di akhir.
- Karusel dan bagan mempertahankan bidang interaksi lokal. Teks yang panjang tetap bergulir, tanpa dipotong menjadi satu layar. Kontras memakai bayang terarah. Judul tema kontras diberi alas gelap setelah hasil awal axe. [Mode gerak rendah](statis390.jpg) dan [mode tanpa skrip](nojs.jpg) diperiksa terpisah.
- Tidak ditemukan bingkai kosong saat perjalanan berlangsung pada sampel akhir. Video memuat persiapan awal halaman. Tidak ada indikasi flicker berulang pada gerak balik di pengujian lokal. Hasil tidak menjamin setiap frame pada jaringan lambat. Teks dapat terpotong batas viewport ketika sedang bergulir. Cakupan tidak mencakup sentuhan pada perangkat fisik.

Baca [regresi](regression-report.md) untuk tautan, interaksi, hidrasi dan ruang lingkup. [Hasil pengukuran](performance-report.md) mencatat batas pengujian memori dan frame.
