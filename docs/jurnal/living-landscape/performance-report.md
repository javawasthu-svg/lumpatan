# Pengukuran R9

Next dev di localhost, Chromium Playwright headless, tanpa pembatasan jaringan atau CPU. Pengukur M9 disalin ke direktori ini. Setiap lebar memakai halaman baru dengan pengumuman bawaan, observasi sampai 3,5 detik setelah load. Median tiga putaran r1–r3 untuk transfer dan pergeseran. LCP hanya terekam dua kali di desktop (1.152 dan 1.140 ms) dan sekali di ponsel.

| Ukuran | M9 | Living Landscape | Selisih |
| --- | ---: | ---: | ---: |
| 1440 × 900 transfer (B) | 1.619.615 | 1.628.056 | +8.441 |
| Aset /jurnal/ desktop (B) | 447.396 | 447.396 | 0 |
| LCP desktop (ms) | 1.432 | 1.146 (dua sampel) | −286 |
| Jumlah layout-shift desktop | 0,00008 | 0,0000693 | −0,0000107 |
| 390 × 844 transfer (B) | 1.422.285 | 1.432.121 | +9.836 |
| Aset /jurnal/ ponsel (B) | 251.482 | 251.482 | 0 |
| LCP ponsel (ms) | tidak terekam | 804 sekali dari tiga | tidak sebanding |
| Jumlah layout-shift ponsel | 0 | 0 | 0 |

Tambahan awal sekitar 0,52% dan 0,69% pada dua ukuran. Tidak ada permintaan bentang pada bingkai awal dari keempat rangkaian visual. Selisih LCP masih dapat dipengaruhi variasi server, cache dan jaringan. Jumlah pergeseran tanpa input selama jendela singkat tidak mewakili CLS lapangan.

## Lima lintasan bolak-balik

[Data mentah](cycles.json) diambil tanpa perekam video di Chromium 1280 × 720. Skrip gerak.mjs melangkah 1% per requestAnimationFrame, mengukur 200 interval per siklus. Setelah jeda 400 ms skrip meminta pengumpulan sampah lewat CDP dan mencatat heap JavaScript. Transfer bentang kumulatif dilaporkan 2.519.037 B dari putaran pertama hingga kelima. Nilai ini terpisah dari transfer muat awal.

| Putaran | rAF per detik | p95 ms | Heap setelah GC (B) |
| --- | ---: | ---: | ---: |
| 1 | 59,41 | 16,8 | 13.676.880 |
| 2 | 60,01 | 16,7 | 13.814.468 |
| 3 | 60,00 | 16,7 | 13.901.504 |
| 4 | 60,00 | 16,7 | 13.899.928 |
| 5 | 60,01 | 16,7 | 13.906.716 |

1.194 elemen halaman, 4.653 node CDP dan 786 pendengar tetap pada kelima sampel. Heap naik sekitar 230 KB dari putaran pertama dan berfluktuasi dalam rentang 7 KB pada tiga putaran terakhir. Pengamatan singkat ini belum membuktikan bebas kebocoran. Frekuensi callback tidak mengukur langsung jumlah frame yang ditampilkan GPU. Memori GPU dan dekode gambar, INP, perangkat fisik, pengujian berkepanjangan dan performa produksi belum diukur. Tidak ada klaim lulus Core Web Vitals produksi.


