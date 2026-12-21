import { expect, test } from "@playwright/test";

const base = "http://localhost:3000";

test.beforeEach(async ({ page }) => {
  await page.goto(base);
  const announcement = page.locator('dialog[aria-label^="Pengumuman"]');
  if (await announcement.count()) {
    await expect(announcement).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(announcement).not.toBeVisible();
  }
});

test("Beranda muat di delapan lebar layar dan menu seluler dapat dicari", async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator(".r-actions a[href='/pelayanan']")).toBeInViewport();
  }
  await page.getByRole("button", { name: "Profil Desa" }).click();
  await expect(page.locator(".r-dropdown a")).toHaveCount(3);
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 360, height: 800 });
  await page.getByRole("button", { name: "Buka navigasi" }).click();
  await page.getByRole("searchbox").fill("Berita");
  await expect(page.locator(".r-drawer nav a")).toHaveAttribute("href", "/berita");
  await page.keyboard.press("Escape");
  await expect(page.locator(".r-drawer")).not.toBeVisible();
});

test("Preferensi publik dan ukuran lencana tetap setelah pemuatan ulang", async ({ page }) => {
  const site = page.locator(".village-os");
  const badges = page.locator(".r-badge");
  await expect(badges).toHaveCount(2);
  await badges.last().scrollIntoViewIfNeeded();
  const sizes = () => badges.evaluateAll(nodes => nodes.map(n => [n.clientWidth, n.clientHeight]));
  const initial = await sizes();
  for (const id of ["night", "contrast", "paper"]) {
    await page.getByRole("button", { name: "Tema", exact: true }).click();
    await page.locator(".r-option").nth(["paper", "night", "contrast"].indexOf(id)).click();
    await page.keyboard.press("Escape");
    await expect(site).toHaveAttribute("data-village-theme", id);
    expect(await sizes()).toEqual(initial);
    for (const badge of await badges.all()) {
      await expect(badge).toHaveCSS("filter", "none");
      await expect.poll(() => badge.evaluate(n => (n as HTMLImageElement).naturalWidth)).toBe(256);
    }
  }
  await page.getByRole("button", { name: "Tema", exact: true }).click();
  await page.getByRole("checkbox", { name: /Mode Lite/ }).check();
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(site).toHaveAttribute("data-lite", "true");
  await expect(page.locator(".r-actions .r-btn")).toHaveCSS("transition-duration", "0s");
  expect(await sizes()).toEqual(initial);
  await expect(page.locator("dialog[aria-label^='Pengumuman']")).not.toBeVisible();
});

test("Preferensi gerak rendah mempertahankan akses kategori statistik", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const stats = page.getByRole("region", { name: "Karusel statistik kependudukan" });
  test.skip(!(await stats.count()), "Bagian statistik disembunyikan CMS");
  await expect(page.locator(".r-actions .r-btn")).toHaveCSS("transition-duration", "0s");
  await stats.getByRole("button", { name: "Statistik berikutnya" }).click();
  await expect(stats.locator("h3")).toHaveText("Pekerjaan");
  await stats.getByRole("button", { name: "Statistik berikutnya" }).press("ArrowLeft");
  await expect(stats.locator("h3")).toHaveText("Jenis kelamin");
  await stats.getByRole("button", { name: "Pendidikan" }).click();
  await expect(stats.locator("h3")).toHaveText("Pendidikan");
});
