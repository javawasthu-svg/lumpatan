import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/publik/retro-icon";
import { sanityImage } from "@/lib/sanity";
import type { HomepageContent } from "@/types/sanity";

export function BagianTokoh({ data }: { data?: HomepageContent["figures"] }) {
  if (!data?.length) return null;
  return (
    <section className="section homepage-figures-section" id="tokoh">
      <div className="container">
        <div className="homepage-figures-heading">
          <div>
            <h2>Tokoh Desa</h2>
            <p>
              Mengenal sosok yang memberi kontribusi dan inspirasi bagi
              masyarakat Desa Lumpatan.
            </p>
          </div>
          <Link href="/profil-tokoh">
            Semua profil tokoh <Icon name="external" mono size={18} />
          </Link>
        </div>
        <div className="homepage-figures-grid">
          {data.map((figure) => {
            const slug = figure.slug?.current;
            if (!slug) return null;
            const photo = figure.photo ? sanityImage(figure.photo, 700) : "";
            return (
              <article key={figure._id} className="homepage-figure-card">
                <Link
                  href={"/profil-tokoh/" + slug}
                  aria-label={figure.fullName}
                  className="homepage-figure-card__media"
                >
                  {photo ? (
                    <Image
                      width={700}
                      height={525}
                      unoptimized
                      src={photo}
                      alt={figure.photoAlt || figure.fullName}
                      loading="lazy"
                    />
                  ) : (
                    <Icon name="head" size={38} />
                  )}
                </Link>
                <div>
                  <span>{figure.category || "Tokoh Desa"}</span>
                  <h3>
                    <Link href={"/profil-tokoh/" + slug}>
                      {figure.fullName}
                    </Link>
                  </h3>
                  {figure.roleTitle && <strong>{figure.roleTitle}</strong>}
                  <p>{figure.shortBio}</p>
                  <Link
                    className="homepage-figure-card__link"
                    href={"/profil-tokoh/" + slug}
                  >
                    Kisah dan kontribusi <Icon name="external" mono size={18} />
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
