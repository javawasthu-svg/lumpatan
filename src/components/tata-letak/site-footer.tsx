import { Branch } from "@/components/publik/jurnal/arsitektur";
import { Icon } from "@/components/publik/retro-icon";
import Link from "next/link";
import { ArrowUpRight, MapPin, ExternalLink, Phone, Mail } from "lucide-react";
import { LogoDesa } from "@/components/branding/logo-desa";
import type { InstallationBrand } from "@/components/branding/installation-brand";
import type { HomepageContent } from "@/types/sanity";

const tautanFooter = [
  { label: "Profil Desa", href: "/profil-desa" },
  { label: "Pemerintahan", href: "/pemerintahan" },
  { label: "Profil Tokoh", href: "/profil-tokoh" },
  { label: "Berita Desa", href: "/berita" },
  { label: "Kegiatan Desa", href: "/kegiatan" },
  { label: "Informasi Pelayanan", href: "/informasi" },
  { label: "Pengumuman", href: "/pengumuman" },
  { label: "Dokumen & Produk Hukum", href: "/#dokumen" },
  { label: "Pelayanan Warga", href: "/pelayanan" },
];

const tautanPortal = [
  { label: "Admin Website (CMS)", href: "/admin" },
  { label: "Dashboard Perangkat Desa", href: "/perangkat/login" },
  { label: "Portal Pelayanan Masyarakat", href: "/pelayanan" },
];

export function SiteFooter({
  settings,
  branding,
  useVisibleLogoLabel,
  brandSlot,
  compact = false,
}: {
  brandSlot?: React.ReactNode;
  settings: HomepageContent["settings"];
  branding?: InstallationBrand;
  useVisibleLogoLabel?: boolean;
  compact?: boolean;
}) {
  const alamat =
    settings?.address ||
    "Desa Lumpatan, Kecamatan Sekayu, Kabupaten Musi Banyuasin, Sumatera Selatan";
  const whatsappNumber = settings?.whatsapp?.replace(/\D/g, "");
  const socials = [
    ["Instagram", settings?.instagram],
    ["Facebook", settings?.facebook],
    ["YouTube", settings?.youtube],
    ["TikTok", settings?.tiktok],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <footer
      className={compact ? "site-footer institution-footer" : "site-footer"}
      id="kontak"
    >
      {brandSlot && <Branch />}
      <div className="container">
        <div className={compact ? "institution-footer__grid" : "footer-main"}>
          <div className="footer-brand">
            {brandSlot ?? (
              <LogoDesa
                variant="light"
                logo={settings?.logo}
                branding={branding}
                useVisibleLabel={useVisibleLogoLabel}
              />
            )}
            {!compact && (
              <p>
                {settings?.footerDescription ||
                  "Ruang informasi dan pelayanan digital Pemerintah Desa Lumpatan. Menghadirkan informasi yang mudah dijangkau dan pelayanan yang semakin dekat dengan masyarakat."}
              </p>
            )}
            <div className="footer-location">
              <MapPin size={17} strokeWidth={1.8} />
              <span>{alamat}</span>
            </div>
            {compact && settings?.officeHours && (
              <p className="institution-footer__hours">
                {settings.officeHours}
              </p>
            )}
            {(settings?.phone ||
              settings?.email ||
              whatsappNumber ||
              settings?.mapEmbedUrl) && (
              <div className="footer-contact">
                {settings?.phone && (
                  <a href={`tel:${settings.phone}`}>
                    <Phone size={14} />
                    {settings.phone}
                  </a>
                )}
                {settings?.email && (
                  <a href={`mailto:${settings.email}`}>
                    <Mail size={14} />
                    {settings.email}
                  </a>
                )}
                {whatsappNumber && (
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp layanan
                  </a>
                )}
                {settings?.mapEmbedUrl && (
                  <a
                    href={settings.mapEmbedUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Lihat lokasi kantor
                  </a>
                )}
              </div>
            )}
            {socials.length > 0 && (
              <div className="footer-socials">
                {socials.map(([label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noreferrer">
                    {label}
                    <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav className="footer-column" aria-label="Jelajahi situs">
            <h2>
              <Icon name="map" mono /> Jelajahi
            </h2>
            {compact ? (
              <ul className="institution-footer__links">
                {tautanFooter
                  .filter(({ href }) => href !== "/pelayanan")
                  .map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
                <li>
                  <Link href="#kontak">Kontak</Link>
                </li>
              </ul>
            ) : (
              tautanFooter.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))
            )}
          </nav>

          <div className="footer-column footer-column--portal">
            <h2>
              <Icon name="portal" mono /> Portal digital
            </h2>
            {(compact ? [...tautanPortal].reverse() : tautanPortal).map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
                <ArrowUpRight size={14} />
              </Link>
            ))}
            {!compact && (
              <p className="footer-portal-note">
                Gunakan kanal resmi sesuai kebutuhan informasi, pengajuan
                layanan, atau pekerjaan pemerintahan desa.
              </p>
            )}
          </div>

          {!compact && (
            <div className="footer-column footer-column--service">
              <h2>
                <Icon name="service" mono /> Pelayanan
              </h2>
              <p>
                {settings?.officeHours ||
                  "Informasi persyaratan, prosedur, dan kanal pengajuan layanan masyarakat."}
              </p>
              <Link
                href="/pelayanan"
                className="footer-inline-link"
                data-magnet
              >
                Buka portal pelayanan <ArrowUpRight size={15} />
              </Link>
            </div>
          )}
        </div>

        <div className="footer-bottom">
          <p>
            {settings?.copyrightText ||
              `© ${new Date().getFullYear()} Pemerintah Desa Lumpatan.`}
          </p>
          {!compact && (
            <p>Informasi resmi · Pelayanan publik · Keterbukaan desa</p>
          )}
        </div>
      </div>
    </footer>
  );
}
