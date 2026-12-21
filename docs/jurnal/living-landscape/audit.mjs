import { chromium } from "playwright";
import fs from "node:fs";
const browser = await chromium.launch();
const url = "http://localhost:3000/";
const out = { issues: [], routes: {}, hashes: [], external: [], axe: {}, overflow: [] };
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type()) && /hydrat|did not match/i.test(m.text()))
      out.issues.push(m.text().slice(0, 200));
  });
  page.on("pageerror", (e) => out.issues.push(e.message));
  out.routes["/"] = (await page.goto(url)).status();
  await page.waitForSelector(".dawn-stage[data-ink]");
  await page.keyboard.press("Escape");
  await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  for (const [i, k] of ["paper", "night", "contrast"].entries()) {
    await page.locator('button[title="Tema"]').click();
    await page.locator(".r-option").nth(i).click();
    await page.keyboard.press("Escape");
    out.axe[k] = await page.evaluate(async () => {
      const data = await window.axe.run(document.querySelector(".village-os"), {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
      });
      return data.violations.map((v) => [
        v.id,
        v.nodes.length,
        v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary]),
      ]);
    });
  }
  const links = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".village-os a[href]")).map((a) => [
      a.href,
      a.origin === location.origin,
      a.pathname,
      a.hash,
      a.hash ? !!document.getElementById(a.hash.slice(1)) : true,
    ]),
  );
  for (const [href, internal, path, hash, valid] of links) {
    if (!internal) {
      out.external.push(href);
      continue;
    }
    if (hash && path === "/") out.hashes.push([hash, valid]);
    if (path in out.routes) continue;
    const r = await page.request.get(href, { maxRedirects: 0, timeout: 55000 });
    out.routes[path] = [r.status(), r.headers().location];
  }
  await page.locator('button[title="Tema"]').click();
  await page.locator(".r-option").first().click();
  await page.keyboard.press("Escape");
  for (const width of [320, 360, 390, 600, 768, 820, 1024, 1051, 1366, 1920]) {
    await page.setViewportSize({ width, height: 844 });
    await page.waitForTimeout(80);
    out.overflow.push([
      width,
      await page.evaluate(() => [
        document.body.scrollWidth - innerWidth,
        ...Array.from(
          document.querySelectorAll("[data-land] .container, .site-footer .container, .r-bar .container"),
        )
          .filter((e) => e.scrollWidth > e.clientWidth + 3)
          .map((n) => [n.className, n.scrollWidth - n.clientWidth]),
      ]),
    ]);
  }
  const noJS = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await noJS.goto(url);
  out.static = await noJS.evaluate(() => [
    getComputedStyle(document.querySelector(".dawn-sky i:last-child")).opacity,
    !!document.querySelector(".r-no-script")?.offsetHeight,
    document.querySelector("[data-land=bumi]").offsetHeight,
    getComputedStyle(document.querySelector("[data-land=bumi]")).backgroundImage,
  ]);
  await noJS.locator("[data-land=musi]").evaluate((n) => n.scrollIntoView({ behavior: "instant" }));
  await noJS.screenshot({ path: import.meta.dirname + "/nojs.jpg" });
} finally {
  fs.writeFileSync(import.meta.dirname + "/audit.json", JSON.stringify(out, null, 2));
  console.log(out);
  await browser.close();
}
