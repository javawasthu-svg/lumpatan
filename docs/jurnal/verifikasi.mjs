import { chromium } from "playwright";
import { writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
const out = import.meta.dirname;
const browser = await chromium.launch();
const report = { pages: [], issues: [], scene: [], links: {}, axe: {} };
const url = "http://localhost:3000";
const axe = process.env.AXE_JS;
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("pageerror", (e) => report.issues.push(e.message.slice(0, 140)));
  page.on("console", (m) => {
    if (m.type() === "error" && /hydration|did not match|hydrated|cannot be a descendant/i.test(m.text()))
      report.issues.push(m.text().slice(0, 180));
  });
  const wait = (ms) => page.waitForTimeout(ms);
  const photo = async (name) => {
    await wait(300);
    await page.screenshot({ path: join(out, name + ".jpg"), quality: 89 });
  };
  const visit = async (path) => {
    const res = await page.goto(url + path, { timeout: 60000 });
    await wait(570);
    const d = page.locator('dialog[aria-label^="Pengumuman"]');
    if (await d.isVisible()) {
      await page.keyboard.press("Escape");
      await wait(130);
    }
    await page.evaluate(() => document.fonts.ready);
    return res.status();
  };
  async function audit(name) {
    if (!axe || !existsSync(axe)) return;
    if (!(await page.evaluate(() => Boolean(window.axe)))) await page.addScriptTag({ path: axe });
    report.axe[name] = await page.evaluate(async () => {
      const result = await window.axe.run(document.querySelector(".village-os"), {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
      });
      return result.violations.map((v) => [
        v.id,
        v.nodes.length,
        v.nodes.slice(0, 4).map((n) => [n.target, n.failureSummary]),
      ]);
    });
  }
  async function size(width) {
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
    await wait(100);
  }
  async function scene(part) {
    await page.evaluate((t) => {
      const hero = document.querySelector(".dawn-track");
      window.scrollTo({ top: t * hero.offsetHeight, behavior: "instant" });
    }, part);
    await wait(250);
    const values = await page.evaluate(() => [
      innerWidth,
      document.querySelector(".r-bar").dataset.sky,
      getComputedStyle(document.querySelector(".lights")).opacity,
      getComputedStyle(document.querySelector(".dawn-sky i:last-child")).opacity,
    ]);
    report.scene.push([part, ...values]);
  }
  const routes = [
    "/",
    "/profil-desa",
    "/pemerintahan",
    "/profil-tokoh",
    "/informasi",
    "/kegiatan",
    "/pengumuman",
    "/berita",
  ];
  const links = new Set();
  for (const path of routes) {
    await size(1440);
    const status = await visit(path);
    const item = { path, status, overflow: [], noHash: [] };
    report.pages.push(item);
    if (status !== 200) continue;
    const found = await page.evaluate(() =>
      [...document.querySelectorAll(".village-os a[href]")]
        .filter((a) => a.origin === location.origin)
        .map((a) => a.pathname + a.hash),
    );
    for (const link of found) links.add(link);
    item.noHash = await page.evaluate(() =>
      [...document.querySelectorAll(".village-os a[href]")]
        .filter(
          (a) => a.pathname === location.pathname && a.hash && !document.getElementById(a.hash.slice(1)),
        )
        .map((a) => a.hash),
    );
    if (path === "/") {
      for (const [fraction, file] of [
        [0, "malam"],
        [0.39, "fajar"],
        [0.71, "siang"],
        [1, "transisi"],
        [0, null],
      ]) {
        await scene(fraction);
        if (file) await photo(file);
      }
      await audit("beranda");
      await scene(0.62);
      const style = await page.addStyleTag({
        content:
          ".r-bar,.dawn-caption,nextjs-portal,.dawn-heading p{visibility:hidden!important}.dawn-stage::after{content:'';position:absolute;z-index:8;inset:auto 0 0;height:70px;background:#f5efe3;mask:url(/jurnal/torn-paper-edge.svg) center/100% 100%}",
      });
      await photo("konsep");
      await style.evaluate((el) => el.remove());
      await scene(0);
      await page.evaluate(() =>
        window.scrollTo({
          top: document.querySelector(".site-footer").getBoundingClientRect().top - 90,
          behavior: "instant",
        }),
      );
      await photo("penutup");
      await page.evaluate(() => window.scrollTo({ top: 1e6, behavior: "instant" }));
      await photo("footer");
      await page.emulateMedia({ reducedMotion: "reduce" });
      await scene(0);
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await scene(0);
      for (const index of [1, 2, 0]) {
        await page.locator('button[title="Tema"]').click();
        await page.locator(".r-option").nth(index).click();
        await page.keyboard.press("Escape");
        await wait(150);
        if (index) await audit(index === 1 ? "malam" : "kontras");
      }
      await page.locator('.r-nav a[href="/informasi"]').click();
      await page.waitForURL("**/informasi");
      await wait(450);
      await page.locator('.r-nav a[href="/"]').click();
      await page.waitForURL(url + "/");
      await page.locator(".dawn-stage").waitFor();
      await wait(450);
      await scene(0.8);
      await scene(0);
    } else {
      await audit(path);
      if (["/berita", "/pemerintahan", "/informasi"].includes(path)) await photo(path.slice(1));
      const detail = found.find((link) => link.startsWith(path + "/") && !link.includes("#"));
      if (detail && !routes.includes(detail)) routes.push(detail);
      if (path.startsWith("/berita/")) await photo("artikel");
    }
    for (const width of path === "/"
      ? [1920, 1280, 1100, 1051, 1024, 768, 600, 430, 390, 360, 320]
      : [1280, 768, 390, 320]) {
      await size(width);
      const extra = await page.evaluate(() => document.body.scrollWidth - innerWidth);
      if (extra > 0) item.overflow.push([width, extra]);
      if (width === 390 && path === "/") {
        await scene(0);
        await photo("seluler");
        await scene(0.71);
        await photo("seluler-siang");
        await scene(0);
      }
    }
    console.log(item);
  }
  for (const href of new Set(
    [...links].map((link) => link.split("#")[0]).concat("/portal/masyarakat", "/portal/perangkat"),
  )) {
    if (report.pages.some((p) => p.path === href)) continue;
    if (
      !/^\/(pelayanan|portal\/masyarakat|portal\/perangkat|perangkat\/login|admin|berita\/[^/]+|kegiatan\/[^/]+|pengumuman\/[^/]+|profil-tokoh\/[^/]+)$/.test(
        href,
      )
    )
      continue;
    const r = await page.request.get(url + href, { maxRedirects: 0, timeout: 45000 });
    report.links[href] = [r.status(), r.headers().location ?? ""];
  }
  const staticPage = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await staticPage.goto(url + "/");
  report.static = {
    day: await staticPage.locator(".dawn-sky i:last-child").evaluate((e) => getComputedStyle(e).opacity),
    menu: await staticPage.locator(".r-no-script").isVisible(),
  };
  console.log(report.links, report.issues, report.scene);
} finally {
  writeFileSync(join(out, "browser.json"), JSON.stringify(report, null, 2));
  await browser.close();
}
