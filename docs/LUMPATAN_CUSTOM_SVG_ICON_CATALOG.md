# LUMPATAN RETRO ICONOGRAPHY

`src/components/publik/retro-icon.tsx` menyediakan 46 ikon asli dengan viewBox 0 0 32 32. Setiap entri memuat tiga path untuk bidang kertas, aksen, dan kontur. Warna berasal dari variabel ink, stock dan spot. Ikon navigasi satu warna memakai currentColor. Bayangan keras dipakai pada ilustrasi pintasan.

| Kelompok | Nama prop |
|---|---|
| Navigasi | home, menu, search, left, right, up, close, external |
| Identitas dan wilayah | office, traditional, profile, history, territory, landscape |
| Layanan | service, letter, document, verify, download, info, announcement, contact |
| Pemerintahan dan kependudukan | government, head, community, population, family, male, female, statistics |
| Publikasi dan kegiatan | news, gallery, camera, calendar, map, location, agriculture, umkm, education, health, aid, activity |
| Tema dan kendali | palette, down, pause, play |

```tsx
import { Icon } from "@/components/publik/retro-icon";
<Icon name="letter" size={44} />
<Icon name="left" mono size={20} />
<Icon name="map" title="Peta desa" />
```

Tanpa title, SVG bersifat dekoratif. Beri tombol tanpa teks nama lewat aria-label. Untuk ikon baru, tambahkan satu entri pada prints dan periksa pada ukuran 20, 32 dan 50 px. Tipe PrintName mengikuti kunci otomatis. Beberapa ikon disiapkan untuk kategori CMS yang belum terbit.

## Dua belas ornamen

`ornament.tsx` mengemas sebelas gambar melalui Art dan satu cap melalui Stamp.

| Nama | Bentuk dan penggunaan |
|---|---|
| sun | Sinar radial pada profil dan ajakan |
| dots | Titik halftone di belakang kartu pos |
| Stamp | Cap melingkar dengan matahari dan sungai dekoratif |
| arrow | Panah lengkung di samping tombol |
| star | Bintang di label pembuka |
| geometry | Belah ketupat di bagian pengantar |
| torn | Tepi potongan kertas di atas footer |
| plant | Daun pada ilustrasi profil |
| river | Gelombang pada keterangan foto |
| sticker | Stiker di judul pengumuman |
| underline | Sapuan garis di bawah judul pengantar |
| frame | Bingkai editorial pada ajakan |

Ilustrasi bersifat dekoratif dan tidak menyatakan lokasi sebenarnya. SVG tidak memuat raster. Lencana Musi Banyuasin kiriman pengguna adalah aset terpisah dalam format WebP transparan 256 × 310 px, 39.798 byte. PNG sumber 1139 × 1381 px tetap utuh di Downloads. Gunakan hanya melalui PublicBrand. Aset resmi di public/branding dan public/logo tetap dipertahankan untuk aplikasi dan dokumen resmi.

[Lencana](../public/themes/lumpatan-retro/lencana-muba.webp) · [Tampilan footer](retro/footer.png)

