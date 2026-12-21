import Link from "next/link";
import { Icon } from "@/components/publik/retro-icon";
import { JudulBagian } from "@/components/ui/judul-bagian";
import type { HomepageContent } from "@/types/sanity";

const kelompokDokumen = [
  {
    ikon: "history" as const,
    judul: "Peraturan Desa",
    deskripsi:
      "Peraturan desa yang telah ditetapkan dan dapat diakses oleh publik.",
    kode: "01 / REGULASI",
  },
  {
    ikon: "verify" as const,
    judul: "Keputusan Kepala Desa",
    deskripsi:
      "Informasi keputusan kepala desa yang telah disetujui untuk dipublikasikan.",
    kode: "02 / KEPUTUSAN",
  },
  {
    ikon: "document" as const,
    judul: "Dokumen Publik",
    deskripsi:
      "Dokumen dan laporan desa yang tersedia sesuai ketentuan keterbukaan informasi.",
    kode: "03 / ARSIP PUBLIK",
  },
];

export function BagianDokumen({
  data,
}: {
  data?: HomepageContent["documents"];
}) {
  const items = data?.length
    ? data.map((item, index) => ({
        id: item._id,
        judul: item.title,
        deskripsi:
          item.description ||
          item.documentNumber ||
          item.category ||
          "Dokumen publik desa",
        kode: item.category || "DOKUMEN PUBLIK",
        href: item.file?.asset?.url || "/informasi",
        icon: index % 2 === 0 ? ("document" as const) : ("verify" as const),
        file: item.file?.asset?.url,
        number: item.documentNumber,
        date: item.issuedAt,
      }))
    : kelompokDokumen.map((item) => ({
        id: item.kode,
        judul: item.judul,
        deskripsi: item.deskripsi,
        kode: item.kode,
        href: "#kontak",
        icon: item.ikon,
        file: undefined,
        number: undefined,
        date: undefined,
      }));
  return (
    <section className="section documents-section" id="dokumen">
      <div className="container">
        <div className="documents-heading">
          <JudulBagian
            judul="Dokumen Publik"
            deskripsi="Temukan dokumen resmi desa. Hanya dokumen yang telah diverifikasi dan dinyatakan terbuka untuk publik yang akan ditampilkan."
          />
          <div className="documents-privacy">
            <Icon name="verify" size={38} /> Publikasi terverifikasi
          </div>
        </div>
        <div className="documents-grid">
          {items.map((dokumen) => {
            const Ikon = dokumen.icon;
            return (
              <article className="document-card" key={dokumen.id}>
                <div className="document-card__top">
                  <span className="document-card__icon">
                    <Icon name={Ikon} size={44} />
                  </span>
                  <span className="document-card__code">{dokumen.kode}</span>
                </div>
                <h3>{dokumen.judul}</h3>
                <p>{dokumen.deskripsi}</p>
                <div className="document-card__bottom">
                  <small>
                    {[
                      dokumen.number !== dokumen.deskripsi && dokumen.number,
                      dokumen.date,
                      dokumen.file
                        ?.split("?")[0]
                        .match(/\.(pdf|docx?)$/i)?.[1]
                        .toUpperCase(),
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </small>
                  {dokumen.file && (
                    <a
                      href={dokumen.file}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Lihat ${dokumen.judul}`}
                    >
                      Lihat <Icon name="external" mono size={16} />
                    </a>
                  )}
                  <Link
                    download={dokumen.file ? true : undefined}
                    href={dokumen.href}
                    target={
                      dokumen.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel="noreferrer"
                    aria-label={`${dokumen.file ? "Unduh" : dokumen.href === "#kontak" ? "Kontak untuk" : "Informasi"} ${dokumen.judul}`}
                  >
                    {dokumen.file
                      ? "Unduh"
                      : dokumen.href === "#kontak"
                        ? "Kontak"
                        : "Informasi"}
                    <Icon
                      name={dokumen.file ? "download" : "external"}
                      mono
                      size={18}
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
