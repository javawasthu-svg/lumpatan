import { Branch } from "@/components/publik/jurnal/arsitektur";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/publik/retro-icon";
import { JudulBagian } from "@/components/ui/judul-bagian";
import type { HomepageContent } from "@/types/sanity";
import { sanityClient, sanityImage } from "@/lib/sanity";

const fokusProfil = [
  "Sejarah, visi, dan misi desa",
  "Kondisi wilayah dan potensi desa",
  "Pemerintahan serta kelembagaan desa",
];

type Potential = { name?: string; description?: string; image?: unknown };

export async function BagianProfil({
  data,
  landscape,
}: {
  data?: HomepageContent["profile"];
  landscape?: HomepageContent["hero"];
}) {
  const potentials = data
    ? await sanityClient
        .fetch<Potential[] | null>(
          '*[_type == "villageProfile"] | order(_updatedAt desc)[0].potentials[]{name,description,image}',
        )
        .catch(() => null)
    : null;
  const photo = data?.coverImage || landscape?.backgroundImage;
  const alt = data?.coverImage
    ? data.coverAlt || data.title
    : landscape?.backgroundAlt;
  const cover = photo ? sanityImage(photo, 1000) : "";
  return (
    <>
      <section className="section profile-section" id="profil">
        <div className="container profile-grid">
          <div className="profile-visual">
            <div className="r-print">
              <Image
                unoptimized
                src={cover || "/jurnal/bentang/musi.webp"}
                alt={cover ? alt || "" : "Ilustrasi lanskap Sungai Musi"}
                width={1000}
                height={780}
                loading="lazy"
              />
              <Branch />
            </div>
            <div className="r-place">
              <Icon name="location" /> {!cover && "Ilustrasi · "}Musi Banyuasin,
              Sumatera Selatan
            </div>
          </div>
          <div className="profile-copy">
            <JudulBagian
              judul={data?.title || "Profil Desa"}
              deskripsi={
                data?.shortDescription ||
                "Website ini menjadi ruang bagi masyarakat untuk mengenal Desa Lumpatan, mengikuti informasi pemerintahan, serta mengetahui program dan pelayanan yang tersedia."
              }
            />
            <p className="profile-copy__detail">
              Informasi profil, sejarah, kondisi wilayah, potensi, serta
              struktur pemerintahan disajikan berdasarkan data resmi yang telah
              diverifikasi oleh pemerintah desa.
            </p>
            <ul className="profile-checklist">
              {fokusProfil.map((item, index) => (
                <li key={item}>
                  <span>
                    <Icon
                      name={
                        index === 0
                          ? "history"
                          : index === 1
                            ? "landscape"
                            : "office"
                      }
                    />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/profil-desa" className="button button--outline">
              Kenali lebih dekat <Icon name="right" mono size={18} />
            </Link>
          </div>
        </div>
      </section>
      {!!potentials?.length && (
        <section className="section potentials" id="potensi">
          <div className="container">
            <h2>Potensi Desa</h2>
            <div className="potential-grid">
              {potentials.map((item, i) => (
                <article key={i}>
                  {Boolean(item.image) && (
                    <Image
                      src={sanityImage(item.image, 960)}
                      alt={item.name || ""}
                      unoptimized
                      width={960}
                      height={640}
                      loading="lazy"
                    />
                  )}
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
