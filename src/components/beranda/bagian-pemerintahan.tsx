import Image from "next/image";
import { sanityImage } from "@/lib/sanity";
import Link from "next/link";
import { Icon } from "@/components/publik/retro-icon";
import { BaganPemerintahan } from "@/components/publik/bagan-pemerintahan";
import type { HomepageContent } from "@/types/sanity";

export function BagianPemerintahan({
  data,
}: {
  data?: HomepageContent["members"];
}) {
  const members = (data ?? [])
    .filter(
      (member) => member.isActive !== false && member.showInChart !== false,
    )
    .slice(0, 6);
  return (
    <section className="section homepage-government-section" id="pemerintahan">
      <div className="container">
        <div className="homepage-government-heading">
          <div>
            <h2>Pemerintahan Desa</h2>
            <p>
              Susunan perangkat dan unsur kelembagaan yang telah dipublikasikan
              melalui CMS Pemerintah Desa.
            </p>
          </div>
          <Link href="/pemerintahan">
            Lihat struktur lengkap <Icon name="external" mono size={18} />
          </Link>
        </div>
        <div className="homepage-government-chart">
          {members.length ? (
            <>
              <div className="portrait-grid">
                {members.map((member) => (
                  <article key={member._id}>
                    {member.photo ? (
                      <Image
                        unoptimized
                        width={560}
                        height={630}
                        loading="lazy"
                        src={sanityImage(member.photo, 560)}
                        alt={member.photoAlt || member.fullName}
                      />
                    ) : (
                      <Icon name="head" size={54} />
                    )}
                    <h3>{member.fullName}</h3>
                    <p>{member.position}</p>
                    <small>
                      {member.organizationUnit || "Pemerintahan Desa"}
                    </small>
                  </article>
                ))}
              </div>
              <details>
                <summary>Lihat bagan organisasi</summary>
                <BaganPemerintahan members={members} />
              </details>
            </>
          ) : (
            <div className="homepage-government-empty">
              <Icon name="government" size={38} />
              <strong>Struktur pemerintahan sedang disiapkan.</strong>
              <span>Informasi akan tampil setelah diperbarui melalui CMS.</span>
            </div>
          )}
        </div>
        <div className="homepage-government-note">
          <Icon name="community" size={38} /> Susunan lengkap Pemerintah Desa,
          BPD, dan unsur kelembagaan dapat dibaca pada halaman Pemerintahan.
        </div>
      </div>
    </section>
  );
}
