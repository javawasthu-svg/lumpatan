"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon, type PrintName } from "./retro-icon";
import { PublicThemePicker, useLite } from "./public-theme";

type Destination = [string, string, PrintName];
const home: Destination = ["/", "Beranda", "home"];
const groups: { label: string; items: Destination[] }[] = [
  {
    label: "Profil Desa",
    items: [
      ["/profil-desa", "Profil Desa", "traditional"],
      ["/pemerintahan", "Pemerintahan", "government"],
      ["/profil-tokoh", "Profil Tokoh", "head"],
    ],
  },
  {
    label: "Kabar Desa",
    items: [
      ["/berita", "Berita", "news"],
      ["/pengumuman", "Pengumuman", "announcement"],
      ["/kegiatan", "Kegiatan", "calendar"],
    ],
  },
];
const more: Destination[] = [
  ["/informasi", "Informasi", "info"],
  ["/#kontak", "Kontak", "contact"],
];
const all = [home, ...groups.flatMap((g) => g.items), ...more];
function Status() {
  const { pending } = useLinkStatus();
  return (
    <span className="sr-only" role="status">
      {pending ? "Memuat halaman…" : ""}
    </span>
  );
}
export function PublicToolbar({
  children,
  service = false,
  identity,
  tagline,
}: {
  children: ReactNode;
  service?: boolean;
  identity: string;
  tagline?: string;
}) {
  const path = usePathname();
  const [open, set] = useState("");
  const nav = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const [query, search] = useState("");
  const matches = ([url]: Destination) => path === url || path.startsWith(url + "/");
  useEffect(() => {
    function outside(e: Event) {
      if (e.target instanceof Node && !nav.current?.contains(e.target)) set("");
    }
    const desktop = matchMedia("(min-width:1051px)");
    function reset() {
      drawer.current?.close();
      set("");
    }
    desktop.addEventListener("change", reset);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  function item(dest: Destination, icon = false) {
    const [href, label, name] = dest;
    return (
      <Link
        key={href}
        href={href}
        prefetch={false}
        aria-current={matches(dest) ? "page" : undefined}
        onClick={() => {
          set("");
          drawer.current?.close();
        }}
      >
        {icon && <Icon name={name} />}
        {label}
        <Status />
      </Link>
    );
  }
  const destinations: Destination[] = service ? [...all, ["/pelayanan", "Layanan Online", "service"]] : all;
  const result = destinations.filter(([, label]) => label.toLowerCase().includes(query.toLowerCase().trim()));
  const current = all.find(matches);
  return (
    <>
      <header className="r-bar">
        <div className="container">
          <div className="r-brand" title={[identity, tagline].filter(Boolean).join(" · ")}>
            {children}
            <span className="sr-only">
              {identity} {tagline}
            </span>
          </div>
          <nav
            className="r-nav"
            ref={nav}
            aria-label="Navigasi utama"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                nav.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
                set("");
              }
            }}
          >
            {item(home)}
            {groups.map(({ label, items }) => (
              <div key={label}>
                <button
                  className={items.some(matches) ? "here" : ""}
                  aria-expanded={open === label}
                  onClick={() => set(open === label ? "" : label)}
                >
                  {label}
                  <Icon name="down" size={15} mono />
                </button>
                {open === label && <div className="r-dropdown">{items.map((i) => item(i, true))}</div>}
              </div>
            ))}
            {more.map((i) => item(i))}
          </nav>
          <div className="r-actions">
            <PublicThemePicker />
            <Link
              href="/pelayanan"
              className="r-btn green"
              aria-current={path === "/pelayanan" ? "page" : undefined}
              data-magnet
              prefetch={false}
            >
              <span>{service ? "Layanan Online" : "Pelayanan"}</span>
              <Icon name="external" mono size={18} />
              <Status />
            </Link>
            <button
              className="r-square r-menu"
              aria-haspopup="dialog"
              aria-label="Buka navigasi"
              onClick={() => {
                search("");
                drawer.current?.showModal();
              }}
            >
              <Icon name="menu" mono />
            </button>
          </div>
        </div>
        <dialog
          className="r-modal r-drawer"
          aria-label="Menu desa"
          ref={drawer}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              drawer.current?.close();
            }
          }}
        >
          <div className="r-modal-head">
            <strong>Menu desa</strong>
            <button className="r-square" aria-label="Tutup navigasi" onClick={() => drawer.current?.close()}>
              <Icon mono name="close" />
            </button>
          </div>
          <label>
            <Icon name="search" />
            <input
              type="search"
              placeholder="Cari menu"
              aria-label="Cari menu"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <nav aria-label="Navigasi seluler">
            {result.map((i) => item(i, true))}
            {!result.length && <p>Menu tidak ditemukan.</p>}
          </nav>
          <Link
            className="r-btn green"
            href="/pelayanan"
            prefetch={false}
            onClick={() => drawer.current?.close()}
          >
            Pelayanan <Icon name="external" mono />
          </Link>
        </dialog>
      </header>
      <noscript>
        <details className="r-no-script">
          <summary>Navigasi desa</summary>
          {destinations.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </details>
      </noscript>
      {current && path !== "/" && (
        <nav aria-label="Jejak halaman" className="r-crumb container">
          <Link href="/">Beranda</Link> /{" "}
          {path === current[0] ? (
            <span aria-current="page">{current[1]}</span>
          ) : (
            <>
              <Link href={current[0]}>{current[1]}</Link> / <span aria-current="page">Detail</span>
            </>
          )}
        </nav>
      )}
    </>
  );
}
export function BackToTop() {
  const lite = useLite();
  const [show, set] = useState(false);
  useEffect(() => {
    const sync = () => set(window.scrollY > 760);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);
  return show ? (
    <button
      className="r-square r-up"
      title="Kembali ke atas"
      aria-label="Kembali ke atas"
      data-magnet
      onClick={() => {
        document.querySelector<HTMLElement>(".r-brand a")?.focus({ preventScroll: true });
        window.scrollTo({
          top: 0,
          behavior: lite || matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth",
        });
      }}
    >
      <Icon name="up" mono />
    </button>
  ) : null;
}
