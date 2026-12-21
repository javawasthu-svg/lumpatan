import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";
import sharp from "sharp";
import assert from "node:assert/strict";
const folder = import.meta.dirname + "/scroll";
mkdirSync(folder, { recursive: true });
const browser = await chromium.launch();
const report = { errors: [], devices: [] };
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => report.errors.push(e.message.slice(0, 170)));
  page.on("console", (msg) => {
    if (msg.type() === "error") report.errors.push(msg.text().slice(0, 175));
  });
  await page.goto("http://localhost:3000/");
  await page.locator(".dawn-stage[data-ink]").waitFor();
  await page.keyboard.press("Escape");
  await page.addStyleTag({ content: "nextjs-portal { visibility:hidden!important }" });
  await page.evaluate(() => document.fonts.ready);
  for (const [device, width, height] of [
    ["desktop", 1440, 900],
    ["tablet", 820, 1180],
    ["mobile", 390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    const result = { device, width, height, stages: [] };
    report.devices.push(result);
    let locked = null;
    const track = page.locator(".dawn-track");
    async function capture(name, f, offset = 0.66) {
      const y =
        typeof f === "number"
          ? await track.evaluate((el, k) => el.getBoundingClientRect().height * k, f)
          : await page
              .locator(f)
              .first()
              .evaluate((el, k) => scrollY + el.getBoundingClientRect().top - innerHeight * k, offset);
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), y);
      await page.waitForTimeout(300);
      const item = await page.evaluate(() => {
        const rect = (s) => document.querySelector(s).getBoundingClientRect();
        const building = rect(".office");
        const css = (s) => getComputedStyle(document.querySelector(s));
        return {
          y: scrollY,
          office: [building.left, building.top, building.width, building.height],
          heading: rect(".dawn-heading").y,
          opacity: css(".dawn-heading").opacity,
          window: css(".lights").opacity,
          day: css(".dawn-sky i:last-child").opacity,
          position: css(".dawn-stage").position,
          overflow: document.body.scrollWidth - innerWidth,
          duplicates: document.querySelectorAll(".site-footer .office,.site-footer .dawn-heading,.endpaper")
            .length,
        };
      });
      Object.assign(item, { name });
      result.stages.push(item);
      assert.equal(item.overflow, 0);
      assert.equal(item.duplicates, 0);
      if (name === "05-lock") locked = item.office;
      if (locked && typeof f === "string") assert.deepEqual(item.office, locked);
      if ([0, 0.15, 0.35, 0.44, 0.71].includes(f) && name !== "14-reduced") {
        const before = await page.screenshot();
        const style = await page.addStyleTag({ content: ".dawn-heading{visibility:hidden!important}" });
        const after = await page.screenshot();
        await style.evaluate((el) => el.remove());
        const a = await sharp(before).removeAlpha().raw().toBuffer(),
          b = await sharp(after).removeAlpha().raw().toBuffer();
        let pixels = 0;
        for (let i = 0; i < a.length; i += 3)
          if (
            Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])) > 3
          )
            pixels++;
        item.titlePixels = pixels;
      }
      await page.screenshot({ path: folder + "/" + device + "-" + name + ".jpg", quality: 89 });
    }
    for (const pair of [
      ["01-night", 0],
      ["02-hidden", 0.15],
      ["03-rise", 0.35],
      ["04-mountain", 0.44],
      ["05-lock", 0.71],
      ["06-paper", 1],
      ["07-statistics", ".statistics-section"],
      ["08-profile", ".profile-section"],
      ["09-news", ".information-section"],
      ["10-closing", ".closing-section", 0.27],
      ["11-footer", ".site-footer", 0.18],
      ["12-reverse", 0.44],
      ["13-top", 0],
    ]) {
      if (typeof pair[1] === "string" && !(await page.locator(pair[1]).count())) continue;
      await capture(...pair);
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await capture("14-reduced", 0);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    console.log(
      device,
      result.stages.map((x) => [x.name, x.titlePixels, x.office[1], x.window]),
    );
  }
} finally {
  writeFileSync(folder + "/measurements.json", JSON.stringify(report, null, 2));
  await browser.close();
}
for (const item of report.devices)
  for (const s of item.stages) {
    if (["01-night", "02-hidden", "13-top"].includes(s.name)) assert.equal(s.titlePixels, 0);
    if (s.name === "04-mountain")
      assert(s.titlePixels > 0 && s.titlePixels < item.stages.find((k) => k.name === "05-lock").titlePixels);
  }
