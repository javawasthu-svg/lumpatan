import Link from "next/link";
import { Icon } from "@/components/publik/retro-icon";

export default function PublicNotFound() {
  return (
    <main className="village-state container">
      <Icon name="map" size={90} />
      <span className="eyebrow">404</span>
      <h1>Halaman tidak ditemukan</h1>
      <p>Informasi yang Anda cari mungkin telah dipindahkan atau belum diterbitkan.</p>
      <Link className="r-btn" href="/">
        <Icon name="left" size={18} mono /> Kembali ke beranda
      </Link>
    </main>
  );
}
