import { chromium } from "playwright";
import fs from "node:fs";
const __dirname = import.meta.dirname;
(async () => {
  const browser = await chromium.launch();
  const tag = process.argv[2] || "sesudah";
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 } });
      await page.addInitScript(() => {
        window.stat = { cls: 0, shifts: [] };
        new PerformanceObserver((list) => {
          for (const e of list.getEntries())
            if (!e.hadRecentInput) {
              stat.cls += e.value;
              stat.shifts.push([
                e.value,
                e.sources.map((source) => source.node?.className || source.node?.nodeName),
              ]);
            }
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((list) => (stat.lcp = list.getEntries().at(-1).startTime)).observe({
          type: "largest-contentful-paint",
          buffered: true,
        });
      });
      await page.goto("http://localhost:3000/", { timeout: 90000 });
      await page.waitForTimeout(3500);
      const stats = await page.evaluate(() => ({
        ...window.stat,
        bytes: performance
          .getEntriesByType("resource")
          .reduce((s, r) => s + r.transferSize, performance.getEntriesByType("navigation")[0].transferSize),
        hero: performance
          .getEntriesByType("resource")
          .filter((r) => r.name.includes("/jurnal/"))
          .reduce((s, r) => s + r.transferSize, 0),
      }));
      console.log(width, stats);
      fs.writeFileSync(__dirname + "/" + tag + width + ".json", JSON.stringify(stats));
      await page.keyboard.press("Escape");
      await page.waitForTimeout(350);
      await page.screenshot({ path: __dirname + "/" + tag + width + ".jpg", quality: 87 });

      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
