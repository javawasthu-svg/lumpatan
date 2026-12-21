import { chromium } from "playwright";
import fs from "node:fs";
import sharp from "sharp";
const dir = import.meta.dirname + "/" + process.argv[2] + "/";
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch();
const report = [];
try {
  await Promise.all(
    [1366, 390].map(async (width) => {
      const p = await b.newPage({
        viewport: { width, height: width === 390 ? 844 : 768 },
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (e) => {
        if (/hydrat|did not match/i.test(e.text()))
          errors.push(e.text().slice(0, 160));
      });
      for (const url of [
        "/",
        "/profil-desa",
        "/pemerintahan",
        "/informasi",
        "/berita",
        "/kegiatan",
        "/pengumuman",
        "/profil-tokoh",
      ]) {
        let path = url;
        for (let i = 0; i < 2; i++) {
          errors.length = 0;
          const res = await p.goto("http://localhost:3000" + path, {
            timeout: 90000,
            waitUntil: "domcontentloaded",
          });
          await p.waitForLoadState("load", { timeout: 15000 }).catch(() => {});
          if (await p.locator(".journal-notice[open]").count())
            await p.keyboard.press("Escape");
          await p.addStyleTag({
            content: "nextjs-portal{visibility:hidden!important}",
          });
          await p.evaluate(() => document.fonts.ready);
          await p.waitForTimeout(850);
          if (await p.locator(".journal-notice[open]").count())
            await p.keyboard.press("Escape");
          await p.waitForTimeout(250);
          const file =
            (path === "/" ? "home" : path.split("/")[1]) +
            (i ? "-detail" : "") +
            "-" +
            width;
          await p.screenshot({ path: dir + file + "-top.jpg", quality: 86 });
          await p.evaluate(async () => {
            for (
              let y = 0;
              y < document.body.scrollHeight;
              y += innerHeight * 0.8
            ) {
              scrollTo({ top: y, behavior: "instant" });
              await new Promise((r) => setTimeout(r, 80));
            }
          });
          await p.waitForTimeout(550);
          await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
          await p.waitForTimeout(500);
          const info = await p.evaluate(() => ({
            overflow: document.documentElement.scrollWidth - innerWidth,
            height: document.body.scrollHeight,
            assets: performance
              .getEntriesByType("resource")
              .filter((r) => r.name.includes("/bentang/")).length,
            bytes: performance
              .getEntriesByType("resource")
              .reduce((s, r) => s + r.transferSize, 0),
            h1: document.querySelector("h1")?.innerText,
          }));
          const shot = await p.screenshot({
            fullPage: true,
            path: dir + file + ".jpg",
            quality: 84,
          });
          await sharp(shot)
            .resize(width > 500 ? 350 : 155)
            .toFile(dir + file + "-mini.jpg");
          report.push({
            file,
            path,
            status: res.status(),
            ...info,
            errors: [...errors],
          });
          console.log(report.at(-1));
          fs.writeFileSync(
            dir + "report.json",
            JSON.stringify(report, null, 2),
          );
          if (
            i ||
            !["/berita", "/kegiatan", "/pengumuman", "/profil-tokoh"].includes(
              url,
            )
          )
            break;
          path = await p
            .locator('a[href^="' + url + '/"]')
            .first()
            .getAttribute("href", { timeout: 500 })
            .catch(() => null);
          if (!path) break;
        }
      }
      await p.close();
    }),
  );
} finally {
  await b.close();
}
