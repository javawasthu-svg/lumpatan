import Link from "next/link";
import { Icon } from "@/components/publik/retro-icon";
import { daftarLayanan } from "@/data/layanan";
import { JudulBagian } from "@/components/ui/judul-bagian";
import type { HomepageContent } from "@/types/sanity";

const iconMap = {
  "file-text": "letter",
  users: "community",
  house: "home",
  "heart-handshake": "service",
  briefcase: "umkm",
  "clipboard-list": "document",
  "message-circle": "contact",
  "search-check": "verify",
  "book-open": "history",
} as const;
const fallbackIcons = ["file-text", "users", "message-circle", "book-open"];

export function BagianLayanan({
  data,
}: {
  data?: HomepageContent["services"];
}) {
  const items = data?.length
    ? data.map((item, index) => ({
        id: item._id,
        nomor: String(index + 1).padStart(2, "0"),
        judul: item.title,
        deskripsi: item.shortDescription || "",
        tujuan: item.externalUrl || "/pelayanan",
        labelTautan: "Informasi layanan",
        iconName: item.iconName || "file-text",
      }))
    : daftarLayanan.map((item, index) => ({
        id: item.nomor,
        nomor: item.nomor,
        judul: item.judul,
        deskripsi: item.deskripsi,
        tujuan: item.tujuan,
        labelTautan: item.labelTautan,
        iconName: fallbackIcons[index],
      }));
  return (
    <section className="section services-section" id="layanan">
      <div className="container">
        <JudulBagian
          judul="Pelayanan Masyarakat"
          deskripsi="Mulai dari informasi administrasi hingga penyampaian aspirasi. Temukan jalur layanan dan persyaratan yang Anda perlukan."
          sisiKanan={
            <Link className="r-btn green" href="/pelayanan" prefetch={false}>
              Portal pelayanan <Icon mono name="external" size={18} />
            </Link>
          }
        />
        <div className="services-grid">
          {items.map((layanan) => {
            const Ikon =
              (layanan.iconName
                ? iconMap[layanan.iconName as keyof typeof iconMap]
                : undefined) || "document";
            return (
              <article className="service-card" key={layanan.id}>
                <div className="service-card__top">
                  <span className="service-card__number">{layanan.nomor}</span>
                  <span className="service-card__icon" data-magnet>
                    <Icon name={Ikon} size={50} />
                  </span>
                </div>
                <h3>{layanan.judul}</h3>
                <p>{layanan.deskripsi}</p>
                <Link href={layanan.tujuan} className="service-card__link">
                  {layanan.labelTautan}
                  <Icon name="external" mono size={18} />
                </Link>
              </article>
            );
          })}
        </div>
        <p className="services-footnote">
          * Ketersediaan layanan digital dan kanal pengajuan akan diinformasikan
          setelah ditetapkan oleh Pemerintah Desa.
        </p>
      </div>
    </section>
  );
}
