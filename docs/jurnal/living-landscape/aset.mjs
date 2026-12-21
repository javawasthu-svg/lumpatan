import sharp from "sharp";
import fs from "node:fs";
const sources = {
  musi: "C:/Users/LENOVO/.codex/generated_images/01a2942b-635b-79a1-b88a-ae11c73b0d82/exec-3633defa-2772-46c8-8fb3-8c216b47f8a2.png",
  sawit:
    "C:/Users/LENOVO/.codex/generated_images/01a2942b-635b-79a1-b88a-ae11c73b0d82/exec-c6843afb-f643-4a6c-9b38-eb685a4dc4b1.png",
  bumi: "C:/Users/LENOVO/.codex/generated_images/01a2942b-635b-79a1-b88a-ae11c73b0d82/exec-90e98494-0339-4c9c-8087-0217808420dd.png",
  batu: "C:/Users/LENOVO/.codex/generated_images/01a2942b-635b-79a1-b88a-ae11c73b0d82/exec-80cb4883-be57-49dc-bccc-b864224b6a94.png",
  minyak:
    "C:/Users/LENOVO/.codex/generated_images/01a2942b-635b-79a1-b88a-ae11c73b0d82/exec-b108cdc0-2ba9-4f12-94f9-763af930cea9.png",
  ufuk: "C:/Users/LENOVO/.codex/generated_images/01a2942b-635b-79a1-b88a-ae11c73b0d82/exec-28c014a4-f40e-45d9-8e5d-a328b4a6035d.png",
  tepi: "C:/Users/LENOVO/.codex/generated_images/01a2942b-635b-79a1-b88a-ae11c73b0d82/exec-28b76022-6658-461e-a8ee-38fbebc41feb.png",
  tajuk:
    "C:/Users/LENOVO/.codex/generated_images/01a2942b-635b-79a1-b88a-ae11c73b0d82/exec-deaacbe5-d8c7-41ea-9209-ebd3875402b6.png",
};
const target = "public/jurnal/bentang/";
const manifest = {},
  tiles = [];
for (const [key, path] of Object.entries(sources)) {
  const { width, height, hasAlpha } = await sharp(path).metadata();
  console.log(key, width, height, hasAlpha);
  const i = tiles.length;
  tiles.push({
    input: await sharp(path)
      .resize(480, 270, { fit: "contain", background: "#172621" })
      .flatten({ background: "#172621" })
      .png()
      .toBuffer(),
    left: (i % 2) * 480,
    top: Math.floor(i / 2) * 270,
  });
  for (const phone of [false, true]) {
    const name = key + (phone ? "-sm" : "") + ".webp";
    const out = target + name;
    const info = await sharp(path)
      .resize({ width: phone ? 900 : 1650, withoutEnlargement: true })
      .webp({ quality: phone ? 70 : 79, alphaQuality: 80, effort: 5 })
      .toFile(out);
    const entry = (manifest[name] = {
      source: path,
      width: info.width,
      height: info.height,
      bytes: info.size,
      alpha: hasAlpha,
    });
    if (hasAlpha) {
      const a = await sharp(out).extractChannel(3).raw().toBuffer();
      entry.clear = a.filter((v) => !v).length;
      entry.solid = a.filter((v) => v === 255).length;
      console.log(name, entry.clear, entry.solid);
    }
  }
}
await sharp({ create: { width: 960, height: 1080, channels: 3, background: "#10201f" } })
  .composite(tiles)
  .jpeg({ quality: 88 })
  .toFile(import.meta.dirname + "/konsep.jpg");
fs.writeFileSync(import.meta.dirname + "/asset-manifest.json", JSON.stringify(manifest, null, 2));
const roles = {
  musi: "Panorama Musi, rumah panggung dan hutan seberang. Mask air dan refleksi memakai koordinat sama.",
  sawit: "Jajaran sawit tengah, jauh dan cahaya jalan kebun.",
  bumi: "Akar berjalin, humus, lempung dan pasir.",
  batu: "Sedimen, rekahan dan urat mineral.",
  minyak: "Pori dan tetes minyak makro.",
  ufuk: "Panorama udara untuk CTA dan footer.",
  tepi: "Semak, vegetasi dekat dan rumput permukaan tanah.",
  tajuk: "Siluet sawit, batang, daun dekat dan tajuk jauh.",
};
for (const [name, entry] of Object.entries(manifest)) {
  entry.role = roles[name.split(/[.-]/)[0]];
  entry.generator = "ImageGen bawaan";
  entry.original = [1672, 941];
  if (entry.alpha) {
    const a = await sharp(target + name)
      .extractChannel(3)
      .raw()
      .toBuffer();
    entry.visible = a.length - entry.clear;
    entry.peakAlpha = (await sharp(target + name).stats()).channels[3].max;
    if (!entry.clear || !entry.visible || entry.peakAlpha < 200) throw Error(name);
  }
}
manifest["perahu.svg"] = {
  width: 260,
  height: 80,
  alpha: true,
  source: "SVG lokal",
  role: "Perahu dan pantulan",
  bytes: fs.statSync(target + "perahu.svg").size,
};
manifest.layers = [
  ["kabut", "CSS .mist"],
  ["refleksi air", "CSS .water dengan mask dari musi"],
  ["tajuk dekat dan jauh", "CSS .crowns / .far / .fronds dari tajuk"],
  ["garis tanah", "CSS .grass dari tepi"],
  ["kilau mineral", "CSS data-plane=batu ::after"],
  ["pipa vertikal", "CSS .bore / .casing / .collars"],
  ["aliran minyak", "CSS .crude i, --phase / --flow / --depth di gerak.ts"],
  ["cahaya kembali", "CSS data-plane=ufuk radial-gradient"],
];
fs.writeFileSync(import.meta.dirname + "/asset-manifest.json", JSON.stringify(manifest, null, 2));
