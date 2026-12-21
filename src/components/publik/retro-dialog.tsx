"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Icon } from "./retro-icon";

export function Lightbox({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, set] = useState(false);
  return (
    <>
      <button
        className="r-image"
        aria-label={"Perbesar foto " + alt}
        onClick={() => {
          set(true);
          dialog.current?.showModal();
        }}
      >
        {children}
        <span data-magnet>
          <Icon name="search" />
        </span>
      </button>
      <dialog ref={dialog} className="r-modal r-light" aria-label={alt} onClose={() => set(false)}>
        <div className="r-modal-head">
          <span>{alt}</span>
          <button className="r-square" aria-label="Tutup foto" onClick={() => dialog.current?.close()}>
            <Icon name="close" mono />
          </button>
        </div>
        {open && <Image unoptimized width={1500} height={1000} src={src} alt={alt} />}
      </dialog>
    </>
  );
}

// Sanity CDN includes the original pixel dimensions in its asset path.
// Reserving each aspect ratio avoids moving the close control while the picture decodes.
function dimensions(url: string) {
  const match = url.match(/-(\d+)x(\d+)\.[a-z0-9]+(?:\?|$)/i);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : { width: 1100, height: 1100 };
}

export function WelcomeImagePopup({
  version,
  imageUrl,
  imageAlt,
  mobileImageUrl,
  desktopImageUrl,
}: {
  version: string;
  imageUrl: string;
  imageAlt?: string;
  mobileImageUrl?: string;
  desktopImageUrl?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  const desktop = dimensions(desktopImageUrl || imageUrl);
  const mobile = dimensions(mobileImageUrl || imageUrl);
  const path = usePathname();
  const router = useRouter();
  const key = "bandar-jaya-welcome-popup:" + version;
  useEffect(() => {
    const modal = dialog.current;
    try {
      if (localStorage.getItem(key) === "dismissed") return;
    } catch {}
    modal?.showModal();
    return () => modal?.close();
  }, [key]);
  function dismiss() {
    try {
      localStorage.setItem(key, "dismissed");
    } catch {}
    dialog.current?.close();
  }
  function home() {
    dismiss();
    if (path !== "/") router.push("/");
    else window.scrollTo({ top: 0, behavior: "instant" });
  }
  return (
    <dialog
      className="r-modal r-light journal-notice"
      style={
        {
          "--poster-wide": desktop.width / desktop.height,
          "--poster-small": mobile.width / mobile.height,
        } as CSSProperties
      }
      ref={dialog}
      aria-label="Pengumuman Pemerintah Desa Lumpatan"
      onCancel={dismiss}
    >
      <div className="r-modal-head">
        <Icon name="letter" size={31} />
        Pengumuman
        <button className="r-square" aria-label="Tutup pengumuman" onClick={dismiss}>
          <Icon name="close" mono />
        </button>
      </div>
      <picture>
        {mobileImageUrl && (
          <source media="(max-width:767px)" srcSet={mobileImageUrl} {...dimensions(mobileImageUrl)} />
        )}
        {desktopImageUrl && (
          <source media="(min-width:768px)" srcSet={desktopImageUrl} {...dimensions(desktopImageUrl)} />
        )}
        <Image
          src={imageUrl}
          alt={imageAlt || "Pengumuman Pemerintah Desa Lumpatan"}
          {...dimensions(imageUrl)}
          unoptimized
        />
      </picture>
      <button
        className="r-btn"
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onClick={home}
      >
        Buka beranda <Icon name="right" mono />
      </button>
    </dialog>
  );
}
