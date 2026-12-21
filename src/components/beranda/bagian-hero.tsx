import Link from "next/link";
import type { HomepageContent } from "@/types/sanity";
import { sanityImage } from "@/lib/sanity";
import { Icon, type PrintName } from "@/components/publik/retro-icon";
import { ArchitecturalCover } from "@/components/publik/jurnal/arsitektur";
import { Art } from "@/components/publik/ornament";
import { MapTicket } from "./peta-interaktif-trigger";

function Shortcut({
  href,
  name,
  title,
  caption,
}: {
  href: string;
  name: PrintName;
  title: string;
  caption: string;
}) {
  return (
    <Link href={href}>
      <span data-magnet>
        <Icon name={name} size={50} />
      </span>
      <span>
        <strong>{title}</strong>
        <small>{caption}</small>
      </span>
      <Icon name="external" mono size={17} />
    </Link>
  );
}

export function BagianHero({
  data,
  settings,
  leader,
  shortcuts,
}: {
  data?: HomepageContent["hero"];
  leader?: NonNullable<HomepageContent["members"]>[number];
  settings?: HomepageContent["settings"];
  shortcuts: { statistics: boolean; gallery: boolean };
}) {
  const photo = leader?.photo ?? data?.backgroundImage;
  const portrait = Boolean(leader?.photo);
  return (
    <>
      <ArchitecturalCover />
      <div className="journal-intro" id="pengantar">
        <div className="quick-band">
          <nav className="r-shortcuts container" aria-label="Sorotan beranda">
            {shortcuts.statistics && (
              <Shortcut
                name="statistics"
                href="#statistik-desa"
                title="Desa dalam Angka"
                caption="Data kependudukan"
              />
            )}
            <Shortcut
              name="news"
              href="/berita"
              title="Kabar Desa"
              caption="Berita dari Lumpatan"
            />
            {shortcuts.gallery && (
              <Shortcut
                name="gallery"
                href="#galeri"
                title="Galeri Desa"
                caption="Foto dan video"
              />
            )}
            <MapTicket url={settings?.mapEmbedUrl} />
          </nav>
        </div>
        <section className="poster container">
          <div className="poster-copy">
            {data?.eyebrow && <p className="r-label">{data.eyebrow}</p>}
            <h2>{data?.headline || "Informasi Desa Lumpatan"}</h2>
            <p className="poster-desc">
              {data?.subheadline ||
                "Selamat datang di portal resmi Desa Lumpatan. Temukan informasi pemerintahan, pelayanan masyarakat, potensi desa, dan kabar terbaru dalam satu tempat."}
            </p>
            <div className="poster-actions">
              <Link
                className="r-btn"
                data-magnet
                href={data?.primaryButtonUrl || "#layanan"}
              >
                {data?.primaryButtonLabel || "Jelajahi Layanan"}
                <Icon name="right" mono size={21} />
              </Link>
              <Link
                className="r-btn outline-print"
                href={data?.secondaryButtonUrl || "#profil"}
              >
                {data?.secondaryButtonLabel || "Mengenal Desa"}
                <Icon name="external" mono size={17} />
              </Link>
            </div>
          </div>
          <div className="poster-scene">
            <figure className="postcard">
              <div className="postcard-print">
                {photo ? (
                  <>
                    {/* Sanity CDN provides the responsive sources. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sanityImage(photo, 960)}
                      srcSet={[480, 640, 800, 960, 1280]
                        .map((w) => sanityImage(photo, w) + " " + w + "w")
                        .join(", ")}
                      sizes="(max-width: 800px) 90vw, (max-width: 1400px) 43vw, 610px"
                      loading="lazy"
                      alt={
                        portrait
                          ? leader?.photoAlt || leader?.fullName || ""
                          : data?.backgroundAlt || ""
                      }
                      style={{
                        objectPosition: portrait
                          ? "center 15%"
                          : data?.backgroundPosition || "center 20%",
                      }}
                    />
                    {!portrait && (
                      <span
                        style={{ opacity: (data?.overlayOpacity ?? 0) / 100 }}
                      />
                    )}
                  </>
                ) : (
                  <>
                    <Art name="sun" />
                    <Icon name="traditional" size={170} />
                  </>
                )}
              </div>
              <figcaption>
                {portrait ? (
                  <>
                    <strong>{leader?.fullName}</strong> {leader?.position}
                  </>
                ) : (
                  "Kecamatan Sekayu · Musi Banyuasin"
                )}
              </figcaption>
            </figure>
          </div>
        </section>
      </div>
    </>
  );
}
