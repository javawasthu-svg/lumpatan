import Image from "next/image";
import { sanityImage } from "@/lib/sanity";
import Link from "next/link";
import { Icon } from "@/components/publik/retro-icon";
import { JudulBagian } from "@/components/ui/judul-bagian";
import { SliderBerita } from "@/components/beranda/slider-berita";
import type { HomepageContent } from "@/types/sanity";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function formatDate(value?: string) {
  const date = value ? new Date(value) : null;
  return date && Number.isFinite(date.getTime())
    ? dateFormat.format(date)
    : "Tanggal belum tersedia";
}

export function BagianBerita({
  data,
  announcements,
  activities,
}: {
  data?: HomepageContent["news"];
  announcements?: HomepageContent["announcements"];
  activities?: HomepageContent["activities"];
}) {
  const lists = [
    {
      title: "Pengumuman terbaru",
      icon: "announcement" as const,
      path: "/pengumuman",
      linkLabel: "Semua pengumuman",
      items: announcements?.map((item) => ({
        ...item,
        date: item.publishedAt,
      })),
      empty: "Belum ada pengumuman yang diterbitkan.",
    },
    {
      title: "Kegiatan desa",
      icon: "calendar" as const,
      path: "/kegiatan",
      linkLabel: "Semua kegiatan",
      items: activities?.map((item) => ({ ...item, date: item.startAt })),
      empty: "Belum ada agenda yang diterbitkan.",
    },
  ];

  return (
    <section className="section information-section" id="informasi">
      <div className="container">
        <JudulBagian
          judul="Berita Desa"
          deskripsi="Satu tempat untuk mengikuti berita, pengumuman, dan agenda resmi Pemerintah Desa Lumpatan."
        />
        <div className="village-updates">
          <div className="village-updates__lead">
            {data?.length ? (
              <SliderBerita items={data} />
            ) : (
              <article className="information-card">
                <span className="information-card__icon">
                  <Icon name="news" size={38} />
                </span>
                <div>
                  <h3>Kabar dan perkembangan Lumpatan</h3>
                  <p>
                    Berita akan tampil setelah diterbitkan melalui dashboard
                    redaksi.
                  </p>
                </div>
              </article>
            )}
            <Link className="village-updates__archive" href="/berita">
              Semua berita <Icon name="external" mono size={18} />
            </Link>
          </div>
          <div className="news-rail">
            {data && data.length > 1 && (
              <div className="related-news">
                {data.slice(1, 3).map(
                  (item) =>
                    item.slug?.current && (
                      <Link
                        key={item._id}
                        href={"/berita/" + item.slug.current}
                      >
                        {item.coverImage ? (
                          <Image
                            unoptimized
                            loading="lazy"
                            width={270}
                            height={200}
                            src={sanityImage(item.coverImage, 270)}
                            alt=""
                          />
                        ) : (
                          <Icon name="news" />
                        )}
                        <span>
                          {item.headline}
                          <small>{formatDate(item.publishedAt)}</small>
                        </span>
                      </Link>
                    ),
                )}
              </div>
            )}
            {lists.map(({ title, icon, path, linkLabel, items, empty }) => (
              <article key={path} className="village-updates__list">
                <span className="information-card__icon">
                  <Icon name={icon} size={42} />
                </span>
                <h3>{title}</h3>
                {items?.length ? (
                  <ul>
                    {items.map((item) => (
                      <li key={item._id}>
                        <Link
                          href={
                            item.slug?.current
                              ? `${path}/${item.slug.current}`
                              : "#informasi"
                          }
                        >
                          <span>{item.title}</span>
                          <small>{formatDate(item.date)}</small>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>{empty}</p>
                )}
                <Link className="village-updates__archive" href={path}>
                  {linkLabel} <Icon name="external" mono size={18} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
