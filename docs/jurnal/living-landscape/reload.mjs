import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch();
const reports = [];
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:3000");
  await page.waitForSelector(".dawn-stage[data-ink]");
  await page.keyboard.press("Escape");
  for (const hash of ["#dokumen", "", "#dokumen", "", "#dokumen", ""]) {
    const before = await page.evaluate((hash) => {
      history.replaceState(history.state, "", "/" + hash);
      document.getElementById(hash ? "dokumen" : "informasi").scrollIntoView({ behavior: "instant" });
      return scrollY;
    }, hash);
    await page.waitForTimeout(200);
    await page.reload();
    await page.waitForSelector(".village-os .dawn-stage[data-ink]");
    await page.waitForTimeout(1000);
    const after = await page.evaluate(() => scrollY);
    reports.push({ hash, before, after, delta: after - before });
  }
  console.log(reports);
  assert(reports.every((row) => Math.abs(row.delta) <= 2));
} finally {
  fs.writeFileSync(import.meta.dirname + "/reload.json", JSON.stringify(reports, null, 2));
  await browser.close();
}
