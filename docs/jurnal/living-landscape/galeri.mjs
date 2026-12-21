import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL("galeri.html", import.meta.url).href);
  const timeline = {};
  for (const id of ["desktop", "laptop", "tablet", "ponsel"]) {
    const { geo, logs, frames } = JSON.parse(readFileSync(import.meta.dirname + "/" + id + ".json"));
    assert.equal(logs.length, 0);
    assert.equal(frames.length, 21);
    assert(frames.every((frame) => !frame.overflow));
    assert.equal(frames[0].assets.length, 0);
    assert.deepEqual(frames.at(-1).active, ["ufuk"]);
    await page.selectOption("select", id);
    for (let i = 0; i <= 20; i++) {
      await page.locator("input").fill(String(i * 5));
      await page.locator("img").evaluate((n) => n.decode());
      assert(
        (await page.locator("img").getAttribute("src")).endsWith(
          id + "-" + String(i * 5).padStart(3, "0") + ".jpg",
        ),
      );
    }
    const range = frames.at(-1).y;
    timeline[id] = {
      range,
      anchors: geo.map(([land, y, height]) => ({
        land,
        y,
        height,
        percent: Math.min(100, +((100 * y) / range).toFixed(2)),
      })),
      files: frames.at(-1).assets,
    };
  }
  writeFileSync(import.meta.dirname + "/scene-timeline.json", JSON.stringify(timeline, null, 2));
  console.log("84 JPG berhasil didekode. Jangkar disimpan.");
} finally {
  await browser.close();
}
