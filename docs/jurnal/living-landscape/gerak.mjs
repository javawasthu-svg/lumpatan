import { chromium } from "playwright";
import fs from "node:fs";
const dir = import.meta.dirname + "/";
const browser = await chromium.launch();
const video = process.argv.includes("--video");
try {
  const viewport = { width: 1280, height: 720 };
  const page = await browser.newPage({ viewport, recordVideo: video ? { dir, size: viewport } : undefined });
  await page.goto("http://localhost:3000/");
  await page.waitForSelector(".dawn-stage[data-ink]");
  await page.keyboard.press("Escape");
  await page.addStyleTag({ content: "nextjs-portal{visibility:hidden!important}" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  if (video) {
    for (const up of [false, true]) {
      await page.evaluate(async (up) => {
        const total = document.documentElement.scrollHeight - innerHeight;
        const start = performance.now(),
          duration = up ? 14800 : 36500;
        await new Promise((resolve) =>
          requestAnimationFrame(function tick(t) {
            const f = Math.min(1, Math.max(0, (t - start) / duration));
            scrollTo({ top: total * (up ? 1 - f : f), behavior: "instant" });
            if (f < 1) requestAnimationFrame(tick);
            else resolve();
          }),
        );
      }, up);
      await page.waitForTimeout(900);
    }
    const path = await page.video().path();
    await page.close();
    fs.copyFileSync(path, dir + "perjalanan.webm");
    fs.unlinkSync(path);
  } else {
    const session = await page.context().newCDPSession(page);
    const stats = [];
    for (let run = 0; run < 5; run++) {
      const frames = await page.evaluate(async () => {
        const total = document.documentElement.scrollHeight - innerHeight,
          deltas = [];
        let last = 0;
        for (let i = 0; i <= 200; i++) {
          const time = await new Promise((resolve) => requestAnimationFrame(resolve));
          if (last) deltas.push(time - last);
          last = time;
          scrollTo({ top: total * (1 - Math.abs(1 - i / 100)), behavior: "instant" });
        }
        return deltas;
      });
      await page.waitForTimeout(400);
      await session.send("HeapProfiler.collectGarbage");
      const heap = await session.send("Runtime.getHeapUsage");
      const dom = await session.send("Memory.getDOMCounters");
      const summary = await page.evaluate(() => ({
        assets: performance
          .getEntriesByType("resource")
          .filter((e) => e.name.includes("/bentang/"))
          .reduce((n, e) => n + e.transferSize, 0),
        elements: document.querySelectorAll("*").length,
      }));
      frames.sort((a, b) => a - b);
      const report = {
        ...summary,
        ...dom,
        heap: heap.usedSize,
        fps: (1000 * frames.length) / frames.reduce((a, b) => a + b),
        median: frames[99],
        p95: frames[189],
        slow: frames.filter((n) => n > 50).length,
      };
      console.log(report);
      stats.push(report);
    }
    fs.writeFileSync(dir + "cycles.json", JSON.stringify(stats, null, 2));
  }
} finally {
  await browser.close();
}
