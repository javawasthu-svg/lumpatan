import Link from "next/link";
import { Icon } from "@/components/publik/retro-icon";
import type { HomepageContent } from "@/types/sanity";

export function BagianAjakan({ data }: { data?: HomepageContent["cta"] }) {
  return (
    <section className="contact-banner" aria-labelledby="judul-bantuan">
      <div className="container contact-banner__layout">
        <div className="contact-banner__copy">
          <h2 id="judul-bantuan">
            {data?.headline || "Ada yang bisa kami bantu?"}
          </h2>
          <p>
            {data?.description ||
              "Informasi dan pelayanan resmi Pemerintah Desa Lumpatan."}
          </p>
        </div>
        <div className="contact-banner__actions">
          <Link
            className="contact-banner__button"
            href={data?.buttonUrl || "#layanan"}
          >
            {data?.buttonLabel || "Lihat pelayanan"}
            <Icon name="right" mono size={18} />
          </Link>
          <Link
            className="contact-banner__button contact-banner__button--outline"
            href="#kontak"
          >
            <Icon name="contact" mono size={18} />
            Hubungi kami
          </Link>
        </div>
      </div>
    </section>
  );
}
