"use client";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { temaSitus, useTema } from "@/components/tata-letak/theme-provider";
import { Icon } from "./retro-icon";

const themes = [
  { id: "paper", nama: "Kertas Lumpatan", warna: ["#f5efe3", "#b85c38", "#294d3b"] },
  { id: "night", nama: "Jurnal Malam", warna: ["#171714", "#e9b949", "#fff9ec"] },
  { id: "contrast", nama: "Kontras tinggi", warna: ["#000", "#fff", "#ff0"] },
  { id: "digital", nama: "Digital Village", warna: ["#161632", "#cbc0ff", "#f4f5fb"] },
  ...temaSitus,
] as const;
const key = "muara-teladan-public-theme";
const effects = "lumpatan-public-lite";
type Preferences = { theme: string; lite: boolean };
const initial = { theme: "paper", lite: false };
const Context = createContext({
  ...initial,
  service: false,
  save: (_value: Preferences) => {
    void _value;
  },
});
export const useLite = () => useContext(Context).lite;

// Runs inside this wrapper before its visible children are parsed.
const boot = `try{const d=document.currentScript.parentElement.dataset,t=localStorage.getItem('${key}');if(${JSON.stringify(themes.map((t) => t.id))}.includes(t))d.villageTheme=t;d.lite=String(localStorage.getItem('${effects}')==='1')}catch{}`;

function useEffects(lite: boolean) {
  const root = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const [revision, refresh] = useState(0);
  useEffect(() => {
    // App Router may replace the loading shell after the pathname changed.
    const content = root.current?.querySelector("#konten-utama");
    if (!content) return;
    const observer = new MutationObserver(() => refresh((value) => value + 1));
    observer.observe(content, { childList: true });
    return () => observer.disconnect();
  }, [path]);
  useEffect(() => {
    const el = root.current;
    if (!el || lite || !("IntersectionObserver" in window)) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = matchMedia("(hover:hover) and (pointer:fine)");
    let frame = 0;
    const active = new Set<HTMLElement>();
    const magnets = new Set<HTMLElement>();
    const nearby = new IntersectionObserver(
      (entries) => {
        for (const item of entries) {
          const target = item.target as HTMLElement;
          if (item.isIntersecting) magnets.add(target);
          else magnets.delete(target);
        }
      },
      { rootMargin: "95px" },
    );
    el.querySelectorAll("[data-magnet]").forEach((node) => nearby.observe(node));
    const tag = el.querySelector<HTMLElement>(".journal-pointer");
    function clear() {
      cancelAnimationFrame(frame);
      for (const node of active) {
        for (const key of ["--mx", "--my", "--zoom"]) node.style.removeProperty(key);
      }
      active.clear();
      if (tag) tag.hidden = true;
    }
    function move(e: PointerEvent) {
      if (!el || motion.matches || !mouse.matches || e.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const hits = [];
        for (const node of magnets) {
          const rect = node.getBoundingClientRect();
          if (!rect.width || rect.bottom < e.clientY - 90 || rect.top > e.clientY + 90) continue;
          const x = e.clientX - rect.left - rect.width / 2,
            y = e.clientY - rect.top - rect.height / 2;
          const strength =
            1 -
            Math.hypot(
              Math.max(0, Math.abs(x) - rect.width / 2),
              Math.max(0, Math.abs(y) - rect.height / 2),
            ) /
              90;
          if (strength > 0) hits.push({ node, x, y, strength });
        }
        clear();
        if (tag && e.target instanceof Element) {
          const link = e.target.closest(
            ".news-slider__media,.newsroom-lead__image,.newsroom-card__image,.village-figure-card__photo,.r-image,a[download]",
          );
          if (link) {
            tag.textContent = link.matches(".r-image")
              ? "Perbesar"
              : link.hasAttribute("download")
                ? "Unduh"
                : "Baca";
            tag.style.transform = `translate3d(${Math.min(innerWidth - 98, e.clientX + 14)}px,${Math.min(innerHeight - 42, e.clientY + 18)}px,0)`;
            tag.hidden = false;
          }
        }
        for (const { node, x, y, strength } of hits) {
          active.add(node);
          node.style.setProperty("--mx", 6 * strength * Math.tanh(x / 65) + "px");
          node.style.setProperty("--my", 6 * strength * Math.tanh(y / 65) + "px");
          node.style.setProperty("--zoom", String(1 + 0.045 * strength));
        }
      });
    }
    const observer = new IntersectionObserver((entries) => {
      for (const item of entries) {
        if (!item.isIntersecting) continue;
        observer.unobserve(item.target);
        const n = item.target as HTMLElement;
        if (motion.matches) continue;
        n.classList.add("ink-in");
      }
    });
    el.querySelectorAll(
      ".service-card,.gallery-card,.homepage-figure-card,.document-card,.profile-visual,.newsroom-card,.public-archive-card,.village-figure-card,.news-slider__media",
    ).forEach((n) => observer.observe(n));
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", clear);
    window.addEventListener("blur", clear);
    window.addEventListener("scroll", clear, { passive: true });
    motion.addEventListener("change", clear);
    mouse.addEventListener("change", clear);
    return () => {
      clear();
      observer.disconnect();
      nearby.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", clear);
      window.removeEventListener("blur", clear);
      window.removeEventListener("scroll", clear);
      motion.removeEventListener("change", clear);
      mouse.removeEventListener("change", clear);
    };
  }, [lite, path, revision]);
  return root;
}

export function PublicTheme({ children, service = false }: { children: ReactNode; service?: boolean }) {
  return service ? <ServiceTheme>{children}</ServiceTheme> : <PaperTheme>{children}</PaperTheme>;
}
function ServiceTheme({ children }: { children: ReactNode }) {
  const { tema, setTema } = useTema();
  return (
    <PaperTheme
      serviceTheme={tema}
      onServiceTheme={(theme) => {
        const entry = temaSitus.find((item) => item.id === theme);
        if (entry) setTema(entry.id);
      }}
    >
      {children}
    </PaperTheme>
  );
}

function PaperTheme({
  children,
  serviceTheme,
  onServiceTheme,
}: {
  children: ReactNode;
  serviceTheme?: string;
  onServiceTheme?: (theme: string) => void;
}) {
  const [prefs, set] = useState(initial);
  const root = useEffects(prefs.lite);

  useEffect(() => {
    try {
      const theme = themes.find((t) => t.id === localStorage.getItem(key))?.id ?? initial.theme;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- mirror pre-hydration preferences in controls
      set({ theme, lite: localStorage.getItem(effects) === "1" });
    } catch {}
  }, []);
  function save(next: Preferences) {
    set(next);
    onServiceTheme?.(next.theme);
    try {
      if (!serviceTheme) localStorage.setItem(key, next.theme);
      localStorage.setItem(effects, next.lite ? "1" : "0");
    } catch {}
  }
  return (
    <Context.Provider
      value={{ ...prefs, theme: serviceTheme ?? prefs.theme, save, service: Boolean(serviceTheme) }}
    >
      <div
        className="village-os"
        ref={root}
        data-village-theme={serviceTheme ?? prefs.theme}
        data-lite={prefs.lite}
        suppressHydrationWarning
      >
        {!serviceTheme && <script dangerouslySetInnerHTML={{ __html: boot }} />}
        {children}
        <span className="journal-pointer" aria-hidden="true" hidden />
      </div>
    </Context.Provider>
  );
}

export function PublicThemePicker() {
  const { theme, lite, save, service } = useContext(Context);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className="r-square"
        data-magnet
        title="Tema"
        aria-label="Tema"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Icon name="sun" mono size={23} />
      </button>
      <dialog className="r-modal r-themes" aria-labelledby="r-title" ref={dialog}>
        <div className="r-modal-head">
          <h2 id="r-title">Tampilan situs</h2>
          <button
            className="r-square"
            onClick={() => dialog.current?.close()}
            aria-label="Tutup pilihan tema"
          >
            <Icon mono name="close" />
          </button>
        </div>
        <label>
          <input type="checkbox" checked={lite} onChange={(e) => save({ theme, lite: e.target.checked })} />{" "}
          Mode Lite · Tanpa animasi
        </label>
        {(service ? temaSitus : themes).map(({ id, warna, nama }) => (
          <button
            className="r-option"
            key={id}
            aria-pressed={theme === id}
            onClick={() => save({ theme: id, lite })}
          >
            <span>
              {warna.map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </span>
            {nama}
            {theme === id && <span>✓</span>}
          </button>
        ))}
      </dialog>
    </>
  );
}

export function Counter({ value }: { value: string }) {
  const lite = useLite();
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, set] = useState(value);
  useEffect(() => {
    const node = ref.current;
    if (!node || lite || !("IntersectionObserver" in window) || !/^\d[\d.]*$/.test(value)) return;
    const motion = matchMedia("(prefers-reduced-motion:reduce)");
    const number = Number(value.replaceAll(".", ""));
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const p = motion.matches ? 1 : Math.max(0, Math.min(1, (now - start) / 550));
        set(p === 1 ? value : Math.round(number * (1 - (1 - p) ** 3)).toLocaleString("id-ID"));
        if (p < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, lite]);
  return (
    <>
      <span aria-hidden ref={ref}>
        {lite ? value : shown}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
