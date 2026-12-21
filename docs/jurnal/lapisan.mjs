// Ekspor deterministik dari foto dan tiga pelat atmosfer. Node 24, sharp bawaan Next.
import sharp from "sharp";
import { readdirSync, writeFileSync } from "node:fs";
const [photo, plates] = process.argv.slice(2);
const w = 1535,
  h = 1181,
  dir = "public/jurnal/";
const { data: pixels, info } = await sharp(photo).removeAlpha().raw().toBuffer({ resolveWithObject: true });
if (info.width !== w || info.height !== h || info.channels !== 3)
  throw Error("Foto tidak sesuai koordinat mask");
const raw = { width: w, height: h, channels: 4 };
const svg = (body) =>
  Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1535" height="1181">' + body + "</svg>");
const mask = async (d) =>
  sharp(svg('<path d="' + d + '" fill="white"/>'))
    .extractChannel(3)
    .raw()
    .toBuffer();
const office = await mask(
  "M135 228H364L538 204V151L512 94V84H1021V94L991 152V204L1153 228H1392V238L1383 247L1380 260L1370 274H1380L1369 296L1372 799H1382V806H1375V900H157V806H149V799H160L162 294L151 275H158L145 256L144 247L135 238Z",
);
const pole = await mask(
  "M811 43Q811 28 819 36L819 45L846 213L853 263L839 280L831 301L820 286L824 835H827V961L834 970V976H829L831 990H894V993H902L912 1019V1046H728V1017L732 994H745V990H807L809 976H804V969L812 961V835H814L814 247L803 232L789 218L799 141Z",
);
const garden = await mask(
  "M0 900L8 876Q8 853 32 843Q27 829 29 804Q36 759 80 767Q115 777 119 843L147 864L179 844L193 849L215 840L238 848L255 844L276 854L286 851L316 861L335 885L335 905L448 905L469 890Q450 879 452 854Q454 821 494 821Q534 825 536 859Q537 883 514 894L524 908L565 912L420 1061H0ZM1535 780Q1481 743 1468 807Q1430 777 1406 813L1400 849L1382 864L1357 850L1349 861L1328 850L1310 856L1293 845L1275 857L1258 849L1244 862L1225 860L1192 891L1194 906L1063 906L1064 889Q1088 883 1086 853Q1081 820 1044 821Q1002 822 1003 860Q1004 885 1029 894L1014 907L989 911L1159 1061H1535Z",
);
const panes = [];
for (const [xs, ys] of [
  [
    [
      [281, 317],
      [329, 355],
    ],
    [
      [451, 481],
      [493, 530],
    ],
  ],
  [
    [
      [453, 489],
      [502, 539],
    ],
    [
      [451, 481],
      [493, 530],
    ],
  ],
  [
    [
      [994, 1030],
      [1043, 1079],
    ],
    [
      [451, 481],
      [493, 530],
    ],
  ],
  [
    [
      [1180, 1199],
      [1212, 1240],
    ],
    [
      [451, 481],
      [493, 530],
    ],
  ],
  [
    [
      [279, 316],
      [326, 354],
    ],
    [
      [733, 775],
      [787, 819],
    ],
  ],
  [
    [
      [454, 491],
      [501, 540],
    ],
    [
      [733, 775],
      [787, 819],
    ],
  ],
  [
    [
      [993, 1033],
      [1043, 1080],
    ],
    [
      [733, 775],
      [787, 819],
    ],
  ],
  [
    [
      [1181, 1203],
      [1214, 1249],
    ],
    [
      [733, 775],
      [787, 819],
    ],
  ],
])
  for (const [l, r] of xs) for (const [t, b] of ys) panes.push({ l, t, r, b });
const names = [
  "ground-environment",
  "kantor-building-cutout",
  "garden-foreground",
  "flag-foreground",
  "window-light-overlay",
  "window-light-mask",
];
const layers = names.map(() => Buffer.alloc(w * h * 4));
const set = (k, i, r, g, b, a = 255) => {
  const layer = layers[k];
  layer[i * 4] = r;
  layer[i * 4 + 1] = g;
  layer[i * 4 + 2] = b;
  layer[i * 4 + 3] = a;
};
for (let i = 0; i < w * h; i++) {
  const x = i % w,
    y = Math.floor(i / w),
    [r, g, b] = pixels.subarray(3 * i, 3 * i + 3);
  if (pole[i]) set(3, i, r, g, b, pole[i]);
  if (pole[i] === 255) continue;
  if (y < 900 && office[i]) {
    if (x > 1311 && x < 1319 && y > 469 && y < 613 && b > 160) continue;
    set(1, i, r, g, b, office[i]);
  } else if (y >= 900 || (!office[i] && y > 539 && (x < 164 || x > 1369))) {
    if (y < 673 && ((b > g - 13 && b > 104) || (x > 1360 && x < 1388 && y < 630))) continue;
    set(0, i, r, g, b);
  }
  // Preserve fine leaf edges where the shrubs and palms overlap the steps.
  if (
    garden[i] &&
    (y > 904 ||
      (!office[i] && y > 781) ||
      (g > b * 1.4 && r > g * 0.36 && g > r * 0.85) ||
      r > g * 1.5 ||
      (g < 85 && r < 85 && b < 60))
  ) {
    set(2, i, r, g, b, garden[i]);
    if (garden[i] === 255) layers[0][4 * i + 3] = layers[1][4 * i + 3] = 0;
  }
}
for (const { l, r, t, b } of panes) {
  const dim = (l > 440 && l < 600 && t > 700) || (l > 1100 && t < 510);
  if (dim) continue;
  for (let y = t; y <= b; y++)
    for (let x = l; x <= r; x++) {
      const i = y * w + x;
      if (!layers[1][i * 4 + 3] || layers[2][i * 4 + 3]) continue;
      const edge = Math.min(x - l, r - x, y - t, b - y),
        v = (b - y) / (b - t),
        light = 0.83 + 0.14 * Math.sin(l);
      set(5, i, 255, 255, 255);
      set(
        4,
        i,
        255,
        153 + 69 * v,
        61 + 91 * v,
        (197 + 34 * v) * light * (0.72 + 0.28 * Math.min(1, edge / 5)),
      );
    }
}
for (const [i, name] of names.entries()) {
  const image = sharp(layers[i], { raw });
  if (i === 5) await image.png({ palette: true }).toFile(dir + name + ".png");
  else await image.webp({ quality: i === 3 ? 94 : 88, effort: 5 }).toFile(dir + name + ".webp");
}
await sharp(photo)
  .webp({ quality: 95 })
  .toFile(dir + "kantor-original-day.webp");
for (const [id, name] of [
  ["b58fc", "night"],
  ["baaa2", "dawn"],
  ["d429f", "day"],
  ["cbd4b", "paper"],
]) {
  const plate = sharp(plates + "/" + readdirSync(plates).find((n) => n.startsWith("exec-" + id)));
  if (name === "paper") {
    const tile = await plate.resize(224, 224).raw().removeAlpha().toBuffer();
    await sharp(tile, { raw: { width: 224, height: 224, channels: 3 } })
      .extend({ top: 0, left: 0, right: 224, bottom: 224, extendWith: "mirror" })
      .webp({ quality: 85 })
      .toFile(dir + "paper-texture.webp");
  } else
    await plate
      .resize(w, h)
      .webp({ quality: 86 })
      .toFile(dir + "sky-" + name + ".webp");
}
// Desktop flag is a separate layer. Keep the mobile flag in the registered plate.
await sharp({ create: { width: w, height: h, channels: 4, background: "#0000" } })
  .composite(layers.slice(0, 3).map((input) => ({ input, raw })))
  .webp({ quality: 88, effort: 6 })
  .toFile(dir + "fasad.webp");
// One registered texture for all physical subjects. The transparent masters remain available for re-export.
const scene = await sharp({ create: { width: w, height: h, channels: 4, background: "#0000" } })
  .composite(layers.slice(0, 4).map((input) => ({ input, raw })))
  .png()
  .toBuffer();
for (const width of [w, 768])
  await sharp(scene)
    .resize(width)
    .webp({ quality: width === w ? 89 : 84, effort: 6 })
    .toFile(dir + "kantor-" + width + ".webp");
for (const [name, sun, lamps] of [
  ["night", 0, 1],
  ["dawn", 0.53, 0.43],
  ["day", 1, 0],
]) {
  const building = await sharp(scene)
    .linear(
      [0.36 + 0.64 * sun, 0.46 + 0.54 * sun, 0.6 + 0.4 * sun, 1],
      [3 * (1 - sun), 10 * (1 - sun), 25 * (1 - sun), 0],
    )
    .png()
    .toBuffer();
  const light = Buffer.from(layers[4]);
  for (let i = 3; i < light.length; i += 4) light[i] *= lamps;
  await sharp(dir + "sky-" + name + ".webp")
    .composite([{ input: building }, { input: light, raw }])
    .webp({ quality: 89 })
    .toFile(dir + "kantor-" + name + "-reference.webp");
}
let seed = 107;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
let path = "M0 34";
for (let x = 0; x < 1600; x += Math.ceil(random() * 7)) {
  const y = Math.round(
    31 +
      9 * Math.sin(x / 123) +
      7 * Math.sin(x / 51) +
      4 * Math.cos(x / 12) +
      random() * 8 +
      random() ** 8 * 6,
  );
  path += " " + x + " " + y;
}
writeFileSync(
  dir + "torn-paper-edge.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 80" preserveAspectRatio="none"><path d="' +
    path +
    'L1600 30V80H0Z"/></svg>',
);
