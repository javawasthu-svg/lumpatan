// The streaming fallback can be shorter than the requested scroll offset.
// Use a single per-tab position only for a reload of this exact home URL.
function restoreOnReload(root: HTMLElement) {
  const key = "lumpatan:home-scroll";
  const address = () => location.pathname + location.search + location.hash;

  function remember() {
    if (!root.isConnected || location.pathname !== "/") return;
    try {
      sessionStorage.setItem(
        key,
        JSON.stringify({ path: address(), top: scrollY }),
      );
    } catch {
      /* Storage can be disabled. Native restoration still applies. */
    }
  }
  const frame = requestAnimationFrame(() => {
    try {
      const saved = sessionStorage.getItem(key);
      if (!saved) return;
      sessionStorage.removeItem(key);
      const navigation = performance.getEntriesByType("navigation")[0] as
        PerformanceNavigationTiming | undefined;
      if (navigation?.type !== "reload") return;
      const { path, top } = JSON.parse(saved);
      if (
        root.isConnected &&
        path === address() &&
        Number.isFinite(top) &&
        top > 0 &&
        Math.abs(scrollY - top) > 1
      )
        window.scrollTo({ top, behavior: "instant" });
    } catch {
      /* The browser handles missing or unavailable state. */
    }
  });
  window.addEventListener("pagehide", remember);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pagehide", remember);
  };
}
export function watchScene(root: HTMLElement, lite: boolean) {
  const cover = root.querySelector<HTMLElement>(".village-home > .dawn");
  const scene = cover?.querySelector<HTMLElement>(".dawn-stage");
  const marker = cover?.querySelector<HTMLElement>(".dawn-track");
  const bar = root.querySelector<HTMLElement>(".r-bar");
  if (!cover || !scene || !marker) return;
  const stage = scene,
    track = marker;
  const motion = matchMedia("(prefers-reduced-motion:reduce)");
  const lead = cover === cover.parentElement?.firstElementChild;
  const releasePosition = restoreOnReload(stage);

  let frame = 0,
    previous = -1;
  function paint() {
    frame = 0;
    const { top, height } = track.getBoundingClientRect();
    const still = lite || motion.matches;
    const p = still ? 1 : Math.min(1, Math.max(0, -top / Math.max(1, height)));
    if (lead && bar) {
      const sky = (still ? top < -1 : p >= 0.81)
        ? "paper"
        : p < 0.29
          ? "night"
          : "day";
      if (bar.dataset.sky !== sky) bar.dataset.sky = sky;
    }

    if (previous === p) return;
    previous = p;
    function ramp(from: number, to: number) {
      const t = Math.max(0, Math.min(1, (p - from) / (to - from)));
      return String(t * t * (3 - 2 * t));
    }
    const style = stage.style;
    style.setProperty("--drift", ramp(0, 0.7));
    style.setProperty("--dawn", ramp(0.15, 0.42));
    style.setProperty("--sun", ramp(0.39, 0.7));
    style.setProperty("--light", ramp(0.15, 0.68));
    // Clear the low valleys first, then slow down near the top of the sky.
    const ascent = Math.min(1, Math.max(0, (p - 0.15) / 0.55));
    style.setProperty("--rise", String(1 - Math.pow(1 - ascent, 1.6)));

    style.setProperty("--cue", ramp(0.71, 0.79));
    const ink = p >= 0.29 ? "dark" : "light";
    if (stage.dataset.ink !== ink) stage.dataset.ink = ink;
    stage.toggleAttribute("data-past", p >= 0.79);
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  // Stop sampling scroll positions outside the cover, including on long articles.
  const inView = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !motion.matches && !lite)
      window.addEventListener("scroll", queue, { passive: true });
    else window.removeEventListener("scroll", queue);
    queue();
  });
  function observe() {
    inView.disconnect();
    inView.observe(coverElement);
    queue();
  }
  const coverElement = cover;
  const resize = new ResizeObserver(queue);

  resize.observe(stage);
  observe();
  window.addEventListener("pageshow", observe);
  window.addEventListener("resize", queue);
  motion.addEventListener("change", observe);
  paint();
  return () => {
    releasePosition();
    inView.disconnect();
    resize.disconnect();
    window.removeEventListener("scroll", queue);
    window.removeEventListener("pageshow", observe);
    window.removeEventListener("resize", queue);
    motion.removeEventListener("change", observe);
    cancelAnimationFrame(frame);
    if (bar) delete bar.dataset.sky;
  };
}
