import { expect, test, type Page } from "@playwright/test";

async function scrollCover(page: Page, progress: number) {
  await page.locator(".dawn-track").evaluate((track, fraction) => {
    window.scrollTo({
      top: track.getBoundingClientRect().height * fraction,
      behavior: "instant",
    });
  }, progress);
}

test("Sampul mengikuti gulir dua arah, navigasi dan preferensi gerak", async ({
  page,
}) => {
  await page.goto("http://localhost:3000/");
  const notice = page.locator(".journal-notice");
  if (await notice.count()) {
    await expect(notice).toBeVisible();
    await page.keyboard.press("Escape");
  }
  test.skip(
    !(await page.locator(".dawn").count()),
    "Sampul tidak diaktifkan CMS",
  );
  const lamps = page.locator(".dawn .lights");
  const day = page.locator(".dawn-sky i:last-child");
  for (const width of [390, 820, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await scrollCover(page, 0);
    await expect(lamps).toHaveCSS("opacity", "1");
    const title = page.locator(".dawn-heading");
    const office = page.locator(".dawn .office");
    const y = () => title.evaluate((el) => el.getBoundingClientRect().top);
    const start = await y();
    expect(start).toBeGreaterThan(844 * 0.53);
    await scrollCover(page, 0.39);
    await expect
      .poll(async () =>
        Number(await lamps.evaluate((n) => getComputedStyle(n).opacity)),
      )
      .toBeCloseTo(0.57, 1);
    expect(await y()).toBeLessThan(start);
    await expect(title).toHaveCSS("opacity", "1");
    await scrollCover(page, 0.72);
    await expect(day).toHaveCSS("opacity", "1");
    await expect(lamps).toHaveCSS("opacity", "0");
    const locked = await office.boundingBox();
    await expect(page.locator(".dawn-stage")).toHaveCSS("position", "sticky");
    await scrollCover(page, 0.8);
    const settled = await office.boundingBox();
    if (!locked || !settled) throw new Error("Kantor tidak terlihat");
    for (const edge of ["x", "y", "width", "height"] as const)
      expect(settled[edge]).toBeCloseTo(locked[edge], 1);
    await page
      .locator(".journal-intro")
      .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    await expect.poll(y).toBeLessThan(0);
    await expect
      .poll(async () => (await office.boundingBox())?.width)
      .toBeCloseTo(locked.width, 1);
    expect(
      await page
        .locator(".dawn-stage")
        .evaluate(
          (stage) =>
            stage.getBoundingClientRect().bottom -
            document.querySelector(".r-bar")!.getBoundingClientRect().bottom,
        ),
    ).toBeLessThanOrEqual(1);
    await page
      .locator(".site-footer")
      .evaluate((el) =>
        el.scrollIntoView({ behavior: "instant", block: "end" }),
      );
    await expect(page.locator(".dawn-stage")).not.toBeInViewport();
    await expect(page.locator("[data-plane], .bore")).toHaveCount(0);
    await expect(
      page.locator(".site-footer .office,.site-footer .endpaper"),
    ).toHaveCount(0);
    await scrollCover(page, 0);
    await expect(lamps).toHaveCSS("opacity", "1");
    await expect.poll(y).toBeCloseTo(start, 1);
  }
  await page.locator('.r-nav a[href="/informasi"]').click();
  await expect(page.locator(".village-information-hero")).toBeVisible();
  await page.locator('.r-nav a[href="/"]').click();
  await scrollCover(page, 0.8);
  await expect(day).toHaveCSS("opacity", "1");
  await scrollCover(page, 0);
  await expect(day).toHaveCSS("opacity", "0");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(day).toHaveCSS("opacity", "1");
  await expect(lamps).toHaveCSS("opacity", "0");
  await expect(page.locator(".dawn-stage")).toHaveCSS("position", "relative");
});

test("Identitas dan alur halaman publik tanpa panggung lanjutan", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (m) => {
    if (/hydration|did not match|hydrated but/i.test(m.text()))
      errors.push(m.text());
  });
  const legacy: string[] = [];
  page.on("request", (r) => {
    if (
      /bentang\/(batu|bumi|minyak|tajuk|tepi|ufuk|perahu|sawit)/.test(r.url())
    )
      legacy.push(r.url());
  });
  await page.goto("http://localhost:3000/");
  const popup = page.locator(".journal-notice");
  if (await popup.count()) {
    await expect(popup).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(popup).not.toBeVisible();
  }
  test.skip(!(await page.locator(".dawn").count()), "Hero disembunyikan");
  await expect(page.locator(".dawn h1")).toHaveText("Desa Lumpatan");
  await expect(page.locator(".dawn-heading span")).toHaveText(
    "Kecamatan Sekayu · Kabupaten Musi Banyuasin",
  );
  await expect(
    page.locator(".perjalanan,.bore,.land-title,.bentang,.paper-tear"),
  ).toHaveCount(0);
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1366, 768],
    [1920, 1080],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height });
    await scrollCover(page, 0.97);
    await expect(page.locator(".dawn-sky i:last-child")).toHaveCSS(
      "opacity",
      "1",
    );
    await expect
      .poll(() =>
        page.evaluate(() => {
          const box = (s: string) =>
            document.querySelector(s)!.getBoundingClientRect();
          return (
            box(".dawn-heading").bottom < box(".office").top &&
            box(".dawn-heading").top >= box(".r-bar").bottom &&
            document.body.scrollWidth <= innerWidth
          );
        }),
      )
      .toBeTruthy();
  }
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.locator(".site-footer").scrollIntoViewIfNeeded();
  await expect(page.locator(".dawn-stage")).not.toBeInViewport();
  if (await page.locator(".homepage-government-chart summary").count()) {
    await page.locator(".homepage-government-chart summary").press("Enter");
    await expect(page.locator(".bj-org-chart-scroll")).toBeVisible();
  }
  await scrollCover(page, 0);
  await expect(page.locator(".lights")).toHaveCSS("opacity", "1");
  expect(errors).toEqual([]);
  expect(legacy).toEqual([]);
});
