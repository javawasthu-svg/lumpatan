import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/publik/retro-icon";
import { NewsTrack } from "./news-track";
import type { NewsItem } from "@/types/sanity";
import { sanityImage } from "@/lib/sanity";

function dateLabel(value?: string) {
  if (!value) return "Berita Desa";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Berita Desa";
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export function SliderBerita({ items }: { items: NewsItem[] }) {
  return (
    <NewsTrack count={items.length}>
      {items.map((item) => {
        const image = item.coverImage ? sanityImage(item.coverImage, 760) : "";
        const href = item.slug?.current ? `/berita/${item.slug.current}` : "#informasi";
        return (
          <article className="news-slider__card" key={item._id}>
            <Link className="news-slider__media" href={href}>
              {image ? (
                <Image
                  src={image}
                  unoptimized
                  width={760}
                  height={430}
                  alt={item.coverAlt || item.headline}
                  loading="lazy"
                />
              ) : (
                <span className="news-slider__placeholder">
                  <Icon name="news" size={50} />
                  <small>BERITA DESA Lumpatan</small>
                </span>
              )}
              <span className="news-slider__category">{item.category || "BERITA DESA"}</span>
            </Link>
            <div className="news-slider__body">
              <div className="news-slider__date">
                <Icon name="calendar" size={20} />
                {dateLabel(item.publishedAt)}
              </div>
              <h3>
                <Link href={href}>{item.headline}</Link>
              </h3>
              <p>{item.summary || "Ikuti informasi dan perkembangan terbaru dari Pemerintah Desa Lumpatan."}</p>
              <div className="news-slider__footer">
                <span>{item.authorName || "Redaksi Desa"}</span>
                <Link href={href} aria-label={`Baca berita: ${item.headline}`}>
                  Baca berita <Icon name="external" mono size={16} />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </NewsTrack>
  );
}
