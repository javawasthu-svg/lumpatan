import Link from "next/link";
import Image from "next/image";
import type { InstallationBrand } from "@/components/branding/installation-brand";
import type { SanityImage } from "@/types/sanity";
import { LogoDesa } from "@/components/branding/logo-desa";

export function PublicBrand({
  branding,
  logo,
  footer = false,
}: {
  branding?: InstallationBrand;
  logo?: SanityImage;
  footer?: boolean;
}) {
  if (branding && (!branding.musiBanyuasin || !/^(desa\s+)?lumpatan$/i.test(branding.name))) {
    return <LogoDesa branding={branding} logo={logo} variant={footer ? "light" : "default"} useVisibleLabel />;
  }
  const name = branding?.name || "Lumpatan";
  return (
    <Link href="/" className="brand-lockup">
      <span className="sr-only">Beranda </span>
      <Image
        className="r-badge"
        src="/themes/lumpatan-retro/lencana-muba.webp"
        alt="Lencana Musi Banyuasin versi retro"
        width={256}
        height={310}
        loading={footer ? "lazy" : "eager"}
        unoptimized
      />
      <span className="brand-lockup__wordmark">
        <span className="brand-lockup__name">{name}</span>
        <span className="brand-lockup__caption">PEMERINTAH DESA</span>
      </span>
    </Link>
  );
}
