import { chromium } from "playwright";
import sharp from "sharp";
const b = await chromium.launch();
try {
  await Promise.all(
    [
      [1366, 768],
      [390, 844],
      [768, 1024],
      [1920, 1080],
      [844, 390],
    ].map(async ([width, height]) => {
      const p = await b.newPage({ viewport: { width, height } });
      p.on("pageerror", (e) => console.log(e.message.slice(0, 100)));
      const file = import.meta.dirname + "/hero-" + width;
      await p.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
      await p.locator(".dawn-stage[data-ink]").waitFor({ timeout: 12000 });
      await p.keyboard.press("Escape");
      await p.addStyleTag({
        content: "nextjs-portal{visibility:hidden!important}",
      });
      await p.evaluate(() => document.fonts.ready);
      for (const step of [0, 0.38, 0.92, 1.5, 2.4]) {
        await p.evaluate(
          (s) =>
            scrollTo({
              top: document.querySelector(".dawn-track").offsetHeight * s,
              behavior: "instant",
            }),
          step,
        );
        await p.waitForTimeout(270);
        const shot = await p.screenshot({
          path: file + "-" + step + ".jpg",
          quality: 90,
        });
        if (step === 0.92) {
          console.log(
            width,
            await p.evaluate(() => [
              document.body.scrollWidth,
              ...[".dawn-stage", ".dawn-heading", ".dawn-flag", ".office"].map(
                (sel) => {
                  const r = document.querySelector(sel).getBoundingClientRect();
                  return [r.y, r.bottom];
                },
              ),
            ]),
          );
          await sharp(shot)
            .resize(Math.min(width, 700))
            .toFile(file + ".jpg");
        }
      }
      if (width === 1366 || width === 390) {
        await p.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 650) {
            scrollTo({ top: y, behavior: "instant" });
            await new Promise((r) => setTimeout(r, 110));
          }
        });
        await p.waitForTimeout(1100);
        const shot = await p.screenshot({
          path: file + "-full.jpg",
          fullPage: true,
        });
        await sharp(shot)
          .resize(width === 1366 ? 430 : 130)
          .toFile(file + "-mini.jpg");
      }
    }),
  );
} finally {
  await b.close();
}
