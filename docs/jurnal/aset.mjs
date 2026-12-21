import sharp from "sharp";
import { readdirSync, writeFileSync, statSync } from "node:fs";
const dir = "public/jurnal/";
const files = {};
for (const name of readdirSync(dir)) {
  if (!/\.(webp|png|svg)$/.test(name)) continue;
  const image = sharp(dir + name);
  const { width, height, hasAlpha } = await image.metadata();
  if (!/768|paper|bukit/.test(name) && (width !== 1535 || height !== 1181)) throw Error(name);
  const entry = (files[name] = { width, height, bytes: statSync(dir + name).size, hasAlpha });
  if (/fasad|cutout|foreground|ground-environment|window-|kantor-\d+/.test(name)) {
    if (!hasAlpha) throw Error(name);
    const buf = await image.extractChannel(3).raw().toBuffer();
    entry.transparent = buf.filter((v) => v === 0).length;
    entry.visible = buf.length - entry.transparent;
    if (!entry.transparent || !entry.visible) throw Error(name);
  }
}
const alpha = async (name) =>
  sharp(dir + name)
    .extractChannel(3)
    .raw()
    .toBuffer();
const mask = await alpha("window-light-mask.png");
const overlay = await alpha("window-light-overlay.webp");
const facade = await alpha("kantor-building-cutout.webp");
const spill = overlay.filter((a, i) => a && (!mask[i] || !facade[i])).length;
if (spill) throw Error("Emisi di luar mask " + spill);
console.log(Object.keys(files).length, "assets checked, spill:", spill);
writeFileSync("docs/jurnal/aset.json", JSON.stringify({ spill, files }, null, 2));
