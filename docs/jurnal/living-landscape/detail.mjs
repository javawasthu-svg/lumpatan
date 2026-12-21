import { chromium } from "playwright";
import sharp from "sharp";
const b = await chromium.launch();
const path = import.meta.dirname + "/";
for (const [w, h] of [
  [1366, 768],
  [390, 844],
]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto("http://localhost:3000");
  await p.waitForSelector(".dawn-stage[data-ink]");
  await p.waitForTimeout(350);
  await p.keyboard.press("Escape");
  await p.addStyleTag({ content: "nextjs-portal{visibility:hidden!important}" });
  const tiles = [],
    width = w < 500 ? 166 : 325,
    height = Math.round((width * h) / w),
    cols = w < 500 ? 8 : 4;
  for (const [key, steps] of Object.entries({
    dataran: [2.2, 1.9, 1.65, 1.45, 1.25, 1, 0.7, 0],
    sawit: [2, 1.65, 1.4, 1.2, 0.95, 0.75, 0.54, 0.25],
    bumi: [1.75, 1.5, 1.25, 1, 0.85, 0.7, 0.5, 0.2],
    ufuk: [1.5, 1.3, 1.1, 0.9, 0.75, 0.6, 0, -4],
  })) {
    for (const t of steps) {
      await p.evaluate(
        ([key, t]) =>
          scrollTo({
            top:
              document.querySelector('[data-land="' + key + '"]').getBoundingClientRect().top +
              scrollY -
              innerHeight * t,
            behavior: "instant",
          }),
        [key, t],
      );
      await p.waitForTimeout(110);
      const i = tiles.length;
      tiles.push({
        input: await sharp(await p.screenshot({ type: "jpeg" }))
          .resize(width, height)
          .toBuffer(),
        left: (i % cols) * width,
        top: Math.floor(i / cols) * height,
      });
    }
  }
  await sharp({
    create: { width: cols * width, height: (tiles.length / cols) * height, channels: 3, background: "#000" },
  })
    .composite(tiles)
    .jpeg({ quality: 90 })
    .toFile(path + "detail" + w + ".jpg");
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.locator('[data-land="minyak"]').evaluate((n) => n.scrollIntoView({ behavior: "instant" }));
  await p.waitForTimeout(350);
  await p.screenshot({ path: path + "statis" + w + ".jpg" });
  await p.close();
}
await b.close();
