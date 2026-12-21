import type { Metadata } from "next";
import { SiteFooter } from "@/components/tata-letak/site-footer";
import { WelcomeImagePopup } from "@/components/publik/retro-dialog";
import { getInstallationBrand } from "@/components/branding/installation-brand";
import { getSiteSettings, getWelcomePopup, sanityImage } from "@/lib/sanity";
import { PublicBrand } from "@/components/publik/retro-brand";
import {
  BackToTop,
  PublicToolbar,
} from "@/components/publik/public-navigation";
import { PublicTheme } from "@/components/publik/public-theme";

import "./public-shell.css";
import "./public-content.css";
import "./heritage.css";
import "./public-footer.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const favicon = settings?.favicon
    ? sanityImage(settings.favicon, 64)
    : undefined;

  return {
    title: {
      absolute:
        settings?.siteName ||
        "Desa Lumpatan | Kecamatan Sekayu, Musi Banyuasin",
    },
    description:
      settings?.tagline ||
      "Website resmi Pemerintah Desa Lumpatan, Kecamatan Sekayu, Kabupaten Musi Banyuasin, Sumatera Selatan.",
    ...(favicon ? { icons: { icon: favicon, shortcut: favicon } } : {}),
  };
}

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, popup, branding] = await Promise.all([
    getSiteSettings(),
    getWelcomePopup(),
    getInstallationBrand(),
  ]);

  return (
    <PublicTheme>
      <a className="village-skip" href="#konten-utama">
        Lewati ke konten
      </a>
      <PublicToolbar
        identity={
          settings?.officialName ||
          settings?.siteName ||
          "Pemerintah Desa Lumpatan"
        }
        tagline={settings?.tagline}
      >
        <PublicBrand branding={branding} logo={settings?.logo} />
      </PublicToolbar>
      <BackToTop />
      {popup?.image ? (
        <WelcomeImagePopup
          imageUrl={sanityImage(popup.image, 1100)}
          mobileImageUrl={
            popup.mobileImage ? sanityImage(popup.mobileImage, 1080) : undefined
          }
          desktopImageUrl={
            popup.desktopImage
              ? sanityImage(popup.desktopImage, 1600)
              : undefined
          }
          imageAlt={popup.altText}
          version={popup.updatedAt || popup.id}
        />
      ) : null}
      <div className="village-content" id="konten-utama" tabIndex={-1}>
        {children}
      </div>

      <SiteFooter
        compact
        settings={settings ?? undefined}
        branding={branding}
        useVisibleLogoLabel
        brandSlot={
          <PublicBrand branding={branding} logo={settings?.logo} footer />
        }
      />
    </PublicTheme>
  );
}
