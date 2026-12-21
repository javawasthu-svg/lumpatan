import { chromium } from "playwright";
import fs from "node:fs";
import sharp from "sharp";
const dir = import.meta.dirname + "/" + process.argv[2] + "/";
fs.mkdirSync(dir + "scroll", { recursive: true });
const browser = await chromium.launch();
const devices = { laptop: [1366, 768], ponsel: [390, 844], tablet: [768, 1024], desktop: [1920, 1080] };
try {
  for (const [id, [width, height]] of Object.entries(devices)) {
    
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 1000 });
    const logs = [],
      frames = [],
      tiles = [];
    page.on("pageerror", (e) => logs.push(e.message));
    page.on("console", (m) => {
      if (/hydrat|did not match/i.test(m.text())) logs.push(m.text().slice(0, 220));
    });
    await page.goto("http://localhost:3000");
    await page.locator(".dawn-stage[data-ink]").waitFor();
    await page.waitForTimeout(480);
    await page.keyboard.press("Escape");
    await page.addStyleTag({ content: "nextjs-portal{visibility:hidden!important}" });
    await page.evaluate(() => document.fonts.ready);
    const geo = await page.evaluate(() =>
      [...document.querySelectorAll(".village-home > *, .site-footer")].map((n) => [
        n.dataset.land || n.className,
        n.getBoundingClientRect().top,
        n.offsetHeight,
      ]),
    );
    console.log(id, geo);
    const count = process.argv[3] ? Number(process.argv[3]) : 20;
    const tw = width > 1000 ? 352 : width > 600 ? 210 : 164,
      th = Math.round((tw * height) / width),
      cols = width > 1000 ? 4 : 7;
    for (let i = 0; i <= count; i++) {
      await page.evaluate(
        (t) =>
          scrollTo({ top: t * (document.documentElement.scrollHeight - innerHeight), behavior: "instant" }),
        i / count,
      );
      await page.waitForTimeout(350);
      const frame = await page.evaluate(() => ({
        y: scrollY,
        overflow: document.body.scrollWidth - innerWidth,
        active: [...document.querySelectorAll("[data-plane][data-active]")].map((n) => n.dataset.plane),
        oil: document.querySelector(".bore[data-active]")?.style.getPropertyValue("--flow"),
        assets: performance
          .getEntriesByType("resource")
          .filter((r) => r.name.includes("/bentang/"))
          .map((r) => r.name.split("/").at(-1)),
      }));
      frames.push(frame);
      const file = id + "-" + String((100 * i) / count).padStart(3, "0") + ".jpg";
      const input = await page.screenshot({ path: dir + "scroll/" + file, quality: 88 });
      tiles.push({
        input: await sharp(input).resize(tw, th).toBuffer(),
        left: (i % cols) * tw,
        top: Math.floor(i / cols) * th,
      });
    }
    await sharp({
      create: {
        width: cols * tw,
        height: Math.ceil(tiles.length / cols) * th,
        channels: 3,
        background: "#112220",
      },
    })
      .composite(tiles)
      .jpeg({ quality: 90 })
      .toFile(dir + id + ".jpg");
    fs.writeFileSync(dir + id + ".json", JSON.stringify({ geo, logs, frames }, null, 2));
    console.log(
      logs,
      frames.map((f) => f.overflow),
      frames[0].assets,
    );
    await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));
    await page.screenshot({path:dir+id+"-full.jpg",fullPage:true,quality:85});
    await page.close();
  }
} finally {
  await browser.close();
}

