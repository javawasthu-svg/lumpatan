# Laporan rekonstruksi situs publik

**Status** — Implementasi presentasi selesai secara lokal. Build produksi masih terhambat konfigurasi Supabase. Tidak ada deployment, push, merge, penggantian domain maupun penulisan ke sistem data.

## Keputusan audit

Root kerja `D:\_bandarjaya\lumpatan` menggunakan Node 24.13.1, Next 16.4.6, React 19.3.1, TypeScript 5.9.3 dan Tailwind 4.3.5. Tidak ditemukan AGENTS.md atau repositori Git di root. Acuan struktur berasal dari src/features/README.md. Snapshot sumber dan hash SHA-256 awal digunakan sebagai pembanding karena status commit lokal tidak dapat diketahui.

Entry beranda ada di `src/app/(situs)/page.tsx`. Grup `(publik)` juga menggunakan komponen tata-letak. Layout, provider, header, pemilih tema dan popup lama pada grup tersebut tetap utuh. Satu perubahan di komponen bersama SiteFooter menambahkan prop React opsional brandSlot. Tanpa prop, SiteFooter merender LogoDesa dengan parameter sebelumnya. Hanya layout (situs) mengirim PublicBrand.

Root layout, globals.css, global-error, installation-brand, logo-desa dan CSS logonya tidak berubah. Tema baru hanya di (situs). Pembanding hash seluruh src, public dan studio menunjukkan perubahan file lama terbatas pada daftar di bawah. Konfigurasi, dependensi, PWA, skema, RLS, autentikasi, kode perangkat, layanan, Sanity dan Supabase tidak diubah. Build dijalankan lewat Next secara langsung karena hook prebuild juga membangun indeks internal dan menyediakan font untuk dokumen.

## Perubahan

| Lokasi | File yang diubah |
|---|---|
| src/app/(situs) | layout.tsx, page.tsx, public-shell.css, public-content.css, error.tsx, not-found.tsx |
| src/components/publik | public-navigation.tsx, public-theme.tsx |
| src/components/tata-letak | site-footer.tsx |
| src/components/beranda | bagian-hero, bagian-pengantar, bagian-statistik, bagian-indikator-cms, bagian-layanan, bagian-profil, bagian-pemerintahan, bagian-tokoh, bagian-berita, bagian-galeri, bagian-dokumen dan bagian-ajakan dalam format TSX |
| src/components/beranda | slider-berita.tsx, news-track.tsx (baru), karusel-statistik.tsx, karusel-statistik.module.css, peta-interaktif-trigger.tsx |

File baru lainnya meliputi loading.tsx di (situs), retro-brand.tsx, retro-icon.tsx, ornament.tsx dan retro-dialog.tsx di komponen publik. Aset tema berada di public/themes/lumpatan-retro. Tes ulang tersedia di e2e/lumpatan-retro.spec.ts.

## Pengalaman warga

Poster asimetris menggantikan banner penuh. Judul CMS memakai sorotan pada frasa pembuka. Toolbar menempatkan akses pelayanan dan tampilan di samping wordmark. Sembilan tujuan navigasi awal tersedia melalui menu, termasuk submenu Profil Desa dan Kabar Desa. Menu ponsel memberi pencarian atas nama menu. Navigasi aktif, pintasan, jejak halaman dan kontrol kembali ke atas melengkapi alur baca.

Sumber getHomepageContent, getSiteSettings, getWelcomePopup, getInstallationBrand dan getStatistikDemografiDesa dipertahankan. Visibilitas, urutan, kategori, slug, link dan sumber media tetap dari kontrak sebelumnya. Tampilan indikator hanya menerima hasil publik terverifikasi. Situs lokal masih membaca konten Bandar Jaya dari konfigurasi Sanity awal sesuai arahan pengguna. Tidak ada penggantian nama otomatis.

Popup memakai versi CMS dan kunci penutupan lama, termasuk pada beranda. Kontrol Buka beranda menerima klik, keyboard dan pelepasan penunjuk setelah digeser. Penutupan tidak diulang pada setiap navigasi. Pengaturan tema lama tetap ada. Foto besar galeri diminta ketika lightbox dibuka.

Peta penduduk sebelumnya tidak dirender di beranda. Modul itu memuat struktur informasi perseorangan. Pemicu dipertahankan dengan impor dinamis tanpa memperluas akses. Pintasan baru memakai mapEmbedUrl dari pengaturan publik. Jika URL kosong, pintasan terbaca sebagai Lokasi Desa dan mengarah ke alamat serta kontak. Tidak dibuat koordinat atau peta baru.

## Bukti tampilan

[Desktop](retro/desktop.png) · [Seluler](retro/mobile.png) · [320 px](retro/compact.png) · [Menu](retro/drawer.png) · [Popup desktop](retro/popup.png) · [Popup seluler](retro/popup-mobile.png) · [Footer](retro/footer.png)

Tangkapan menggunakan server pengembangan asli. Indikator merah Next menunjukkan error konfigurasi Supabase awal. Tidak dihapus dari gambar.

