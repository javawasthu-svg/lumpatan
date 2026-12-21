import type { Metadata } from "next";
import { PublicBrand } from "@/components/publik/retro-brand";
import { PublicToolbar, BackToTop } from "@/components/publik/public-navigation";
import { PublicTheme } from "@/components/publik/public-theme";
import "../(situs)/public-shell.css";
import "../(situs)/public-content.css";
import "../(situs)/dawn.css";
import { SiteFooter } from "@/components/tata-letak/site-footer";
import { ThemeProvider } from "@/components/tata-letak/theme-provider";
import { WelcomeImagePopup } from "@/components/tata-letak/welcome-image-popup";
import { getInstallationBrand } from "@/components/branding/installation-brand";
import { getSiteSettings, getWelcomePopup, sanityImage } from "@/lib/sanity";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const favicon = settings?.favicon ? sanityImage(settings.favicon, 64) : undefined;

  return {
    title: settings?.siteName || undefined,
    description: settings?.tagline || undefined,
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
    <ThemeProvider>
      <PublicTheme service>
        <a className="village-skip" href="#konten-utama">
          Lewati ke konten
        </a>
        <PublicToolbar
          service
          identity={settings?.officialName || settings?.siteName || "Pemerintah Desa Lumpatan"}
          tagline={settings?.tagline}
        >
          <PublicBrand branding={branding} logo={settings?.logo} />
        </PublicToolbar>
        <BackToTop />
        {popup?.image ? (
          <WelcomeImagePopup
            imageUrl={sanityImage(popup.image, 1100)}
            mobileImageUrl={popup.mobileImage ? sanityImage(popup.mobileImage, 1080) : undefined}
            desktopImageUrl={popup.desktopImage ? sanityImage(popup.desktopImage, 1600) : undefined}
            imageAlt={popup.altText}
            version={popup.updatedAt || popup.id}
          />
        ) : null}
        <div className="journal-service" id="konten-utama" tabIndex={-1}>
          {children}
        </div>
        <SiteFooter
          settings={settings ?? undefined}
          branding={branding}
          brandSlot={<PublicBrand branding={branding} logo={settings?.logo} footer />}
        />
      </PublicTheme>
    </ThemeProvider>
  );
}
