import { Lightbox } from "@/components/publik/retro-dialog";
import Image from "next/image";
import { Icon } from "@/components/publik/retro-icon";
import { sanityImage } from "@/lib/sanity";
import { JudulBagian } from "@/components/ui/judul-bagian";
import type { HomepageContent } from "@/types/sanity";

export function BagianGaleri({ data }: { data?: HomepageContent["gallery"] }) {
  return (
    <section className="section gallery-section" id="galeri">
      <div className="container">
        <JudulBagian
          judul="Galeri Desa"
          deskripsi="Dokumentasi kegiatan dan perkembangan Desa Lumpatan."
        />
        {data?.length ? (
          <div className="gallery-grid">
            {data.map((item) => {
              const image = item.image ? sanityImage(item.image, 640) : "";
              return (
                <article className="gallery-card" key={item._id}>
                  {image ? (
                    <Lightbox
                      src={sanityImage(item.image, 1500)}
                      alt={item.alt || item.title}
                    >
                      <Image
                        src={image}
                        unoptimized
                        width={640}
                        height={480}
                        alt={item.alt || item.title}
                        loading="lazy"
                      />
                    </Lightbox>
                  ) : item.videoUrl ? (
                    <a
                      href={item.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="gallery-card__video"
                    >
                      Tonton dokumentasi video ↗
                    </a>
                  ) : null}
                  <div>
                    <span>{item.category || "Dokumentasi"}</span>
                    <h3>{item.title}</h3>
                    {item.description && <p>{item.description}</p>}
                    {item.credit && <small>{item.credit}</small>}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="public-archive__empty">
            <span>
              <Icon name="gallery" size={38} />
            </span>
            <h3>Belum ada dokumentasi</h3>
            <p>Foto dan video akan muncul setelah diterbitkan.</p>
          </div>
        )}
      </div>
    </section>
  );
}
