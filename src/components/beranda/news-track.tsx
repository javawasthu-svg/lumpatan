"use client";
import { useRef, type ReactNode } from "react";
import { Icon } from "@/components/publik/retro-icon";
import { useLite } from "@/components/publik/public-theme";
export function NewsTrack({ count, children }: { count: number; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const lite = useLite();
  function move(step: number) {
    const el = track.current;
    if (!el) return;
    const width = el.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap);
    el.scrollBy({
      left: step * width,
      behavior: lite || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  return (
    <div
      className="news-slider"
      role="region"
      aria-label="Berita terbaru"
      onKeyDown={(e) => {
        if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
        e.preventDefault();
        track.current?.focus({ preventScroll: true });
        move(e.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div className="news-slider__toolbar">
        <div className="news-slider__count">{count} BERITA TERBARU</div>
        {count > 1 && (
          <div className="news-slider__controls">
            {[-1, 1].map((step) => (
              <button
                type="button"
                key={step}
                onClick={() => move(step)}
                aria-label={step < 0 ? "Berita sebelumnya" : "Berita berikutnya"}
              >
                <Icon name={step < 0 ? "left" : "right"} mono />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="news-slider__track" tabIndex={0} role="group" aria-label="Daftar berita" ref={track}>
        {children}
      </div>
      {count > 1 && (
        <div className="news-slider__hint">
          Geser untuk melihat berita lainnya <Icon name="right" size={18} mono />
        </div>
      )}
    </div>
  );
}
