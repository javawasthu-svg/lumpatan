"use client";
import Link from "next/link";

import { Icon } from "@/components/publik/retro-icon";

export default function PublicError({ retry }: { retry: () => void }) {
  return (
    <main className="village-state container">
      <Icon name="office" size={90} />
      <h1>Halaman belum dapat dimuat</h1>
      <p>Coba muat kembali untuk membuka informasi desa.</p>
      <button className="r-btn" type="button" onClick={retry}>
        <Icon name="right" mono /> Muat kembali
      </button>{" "}
      <Link href="/" className="r-btn outline-print">
        Kembali ke beranda
      </Link>
    </main>
  );
}
